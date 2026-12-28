import type { AmbienceType } from '../types/game';

/**
 * Uzun, rahatsız etmeyen ve kendini tekrar etmeyen (non-repetitive)
 * bağlamsal ortam sesi motoru.
 *
 * Her ortam:
 * - 36–48 saniyelik dikişsiz (crossfade'li) pembe/kahverengi gürültü katmanları
 * - Birbirine asal periyotlu yavaş LFO modülasyonları (loop hissi oluşmaz)
 * - Rastgele aralıklı gerçekçi mikro ses olayları (çatal-kaşık, fincan, araç geçişi,
 *   klavye tıkırtısı, kasa bip sesi, çay bardağı, makas çıtırtısı vb.)
 * ile oluşturulur.
 */
class ContextualAmbienceEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeGroupGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private activeTimers: number[] = [];
  private noiseCache = new Map<string, AudioBuffer>();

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

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.masterGain) {
      const target = this.isMuted ? 0.0001 : Math.max(0.0001, this.volume);
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      const target = this.isMuted ? 0.0001 : Math.max(0.0001, this.volume);
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
  }

  public ensureCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0.0001 : Math.max(0.0001, this.volume);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /**
   * Dikişsiz (seamless) uzun pembe veya kahverengi gürültü tamponu üretir.
   * Son 2 saniye ile başlangıç 2 saniye yumuşak crossfade edilir.
   */
  private getNoiseBuffer(kind: 'pink' | 'brown' | 'white', seconds: number): AudioBuffer | null {
    const ctx = this.ctx;
    if (!ctx) return null;
    const key = `${kind}_${seconds}`;
    const cached = this.noiseCache.get(key);
    if (cached) return cached;

    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * seconds);
    const fadeLen = Math.min(Math.floor(sampleRate * 2.5), Math.floor(length / 6));
    const buffer = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      if (kind === 'white') {
        for (let i = 0; i < length; i++) {
          data[i] = Math.random() * 2 - 1;
        }
      } else if (kind === 'pink') {
        // Paul Kellet's refined pink noise algorithm
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < length; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.065;
          b6 = white * 0.115926;
        }
      } else {
        // Brown noise
        let lastOut = 0;
        for (let i = 0; i < length; i++) {
          const white = Math.random() * 2 - 1;
          lastOut = (lastOut + 0.02 * white) / 1.02;
          data[i] = lastOut * 2.2;
        }
      }

      // Crossfade loop seam so there is never an audible click or reset
      for (let i = 0; i < fadeLen; i++) {
        const t = i / fadeLen;
        const tailIdx = length - fadeLen + i;
        const blended = data[tailIdx] * (1 - t) + data[i] * t;
        data[i] = blended;
        data[tailIdx] = blended;
      }
    }

    this.noiseCache.set(key, buffer);
    return buffer;
  }

  private scheduleRandomEvent(
    fn: () => void,
    minMs: number,
    maxMs: number,
    firstDelayMs?: number
  ): void {
    const delay =
      firstDelayMs !== undefined
        ? firstDelayMs
        : minMs + Math.random() * (maxMs - minMs);
    const id = window.setTimeout(() => {
      if (!this.isPlaying) return;
      fn();
      this.scheduleRandomEvent(fn, minMs, maxMs);
    }, delay);
    this.activeTimers.push(id);
  }

  private createFilteredBed(
    group: GainNode,
    kind: 'pink' | 'brown',
    seconds: number,
    filterType: BiquadFilterType,
    freq: number,
    q: number,
    gainVal: number,
    lfoPeriodSec?: number,
    lfoDepth?: number,
    freqLfoPeriodSec?: number,
    freqLfoDepth?: number
  ): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const buffer = this.getNoiseBuffer(kind, seconds);
    if (!buffer) return;

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    filter.Q.value = q;

    const gain = ctx.createGain();
    gain.gain.value = gainVal;

    // Gentle volume drift LFO to eliminate static loop perception
    if (lfoPeriodSec && lfoDepth) {
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 1 / lfoPeriodSec;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = lfoDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      lfo.start();
      this.activeNodes.push(lfo, lfoGain);
    }

    // Gentle filter sweep LFO
    if (freqLfoPeriodSec && freqLfoDepth) {
      const fLfo = ctx.createOscillator();
      fLfo.type = 'sine';
      fLfo.frequency.value = 1 / freqLfoPeriodSec;
      const fLfoGain = ctx.createGain();
      fLfoGain.gain.value = freqLfoDepth;
      fLfo.connect(fLfoGain);
      fLfoGain.connect(filter.frequency);
      fLfo.start();
      this.activeNodes.push(fLfo, fLfoGain);
    }

    src.connect(filter);
    filter.connect(gain);
    gain.connect(group);

    // Random start offset so repeated sessions never begin the same way
    const offset = Math.random() * Math.max(1, seconds - 2);
    src.start(0, offset);
    this.activeNodes.push(src, filter, gain);
  }

  private panNode(group: GainNode, panVal: number): AudioNode {
    const ctx = this.ctx;
    if (!ctx || !ctx.createStereoPanner) return group;
    const panner = ctx.createStereoPanner();
    panner.pan.value = Math.max(-0.85, Math.min(0.85, panVal));
    panner.connect(group);
    return panner;
  }

  // --- Realistic Subtle Micro-Events ---

  /** Distant porcelain cup / cutlery clink (restaurant & cafe) */
  private playClink(group: GainNode): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const dest = this.panNode(group, (Math.random() - 0.5) * 1.4);
    const baseFreq = 2600 + Math.random() * 1900;
    const vol = 0.018 + Math.random() * 0.022;

    const partials = [1, 2.13, 3.41];
    partials.forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * ratio, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * ratio * 0.992, now + 0.14);
      const pVol = vol / (idx + 1.1);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(pVol, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09 + Math.random() * 0.09);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.25);
    });
  }

  /** Soft distant espresso steam hiss burst */
  private playSteamHiss(group: GainNode): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const buf = this.getNoiseBuffer('white', 12);
    if (!buf) return;
    const now = ctx.currentTime;
    const dur = 0.9 + Math.random() * 1.3;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3200 + Math.random() * 1000, now);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.018 + Math.random() * 0.012, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.panNode(group, (Math.random() - 0.5) * 1.1));
    src.start(now, Math.random() * 8, dur + 0.1);
  }

  /** Subtle distant passing car whoosh */
  private playCarPass(group: GainNode): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const buf = this.getNoiseBuffer('brown', 24);
    if (!buf) return;
    const now = ctx.currentTime;
    const dur = 2.6 + Math.random() * 2.2;
    const startPan = Math.random() > 0.5 ? -0.75 : 0.75;

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.1;
    filter.frequency.setValueAtTime(220, now);
    filter.frequency.exponentialRampToValueAtTime(520 + Math.random() * 220, now + dur * 0.48);
    filter.frequency.exponentialRampToValueAtTime(170, now + dur);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065 + Math.random() * 0.035, now + dur * 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(gain);

    if (ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(startPan, now);
      panner.pan.linearRampToValueAtTime(-startPan, now + dur);
      gain.connect(panner);
      panner.connect(group);
    } else {
      gain.connect(group);
    }

    src.start(now, Math.random() * 14, dur + 0.1);
  }

  /** Soft distant muted keyboard typing burst (office/zoom) */
  private playTypingBurst(group: GainNode): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const keys = 3 + Math.floor(Math.random() * 6);
    const dest = this.panNode(group, (Math.random() - 0.5) * 1.2);
    let t = ctx.currentTime;

    for (let i = 0; i < keys; i++) {
      const buf = this.getNoiseBuffer('white', 12);
      if (!buf) break;
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1400 + Math.random() * 900;
      filter.Q.value = 3.2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.014 + Math.random() * 0.01, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      src.start(t, Math.random() * 8, 0.05);
      t += 0.075 + Math.random() * 0.11;
    }
  }

  /** Very distant market checkout beep */
  private playMarketBeep(group: GainNode): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2150 + (Math.random() - 0.5) * 140, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.016, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
    osc.connect(gain);
    gain.connect(this.panNode(group, (Math.random() - 0.5) * 1.4));
    osc.start(now);
    osc.stop(now + 0.12);
  }

  /** Subtle barber scissor snip-snip */
  private playScissorSnip(group: GainNode): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const snips = Math.random() > 0.45 ? 2 : 1;
    const dest = this.panNode(group, (Math.random() - 0.5) * 0.9);
    let t = ctx.currentTime;
    for (let i = 0; i < snips; i++) {
      const buf = this.getNoiseBuffer('white', 12);
      if (!buf) break;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 5200 + Math.random() * 1500;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.022, t + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.038);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      src.start(t, Math.random() * 8, 0.055);
      t += 0.17 + Math.random() * 0.08;
    }
  }

  /** Soft subtle Turkish tea glass stir/clink */
  private playTeaGlassClink(group: GainNode): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const dest = this.panNode(group, (Math.random() - 0.5) * 1.3);
    const freq = 3900 + Math.random() * 850;
    const hits = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < hits; i++) {
      const t = now + i * (0.14 + Math.random() * 0.06);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq + i * 90, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.016, t + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t);
      osc.stop(t + 0.09);
    }
  }

  public start(ambience: AmbienceType): void {
    const ctx = this.ensureCtx();
    if (!ctx || !this.masterGain) return;

    // Fade out previous soundscape smoothly without jarring cuts
    this.stop(true);

    this.currentAmbience = ambience;
    this.isPlaying = true;

    const group = ctx.createGain();
    group.gain.setValueAtTime(0.0001, ctx.currentTime);
    // Gentle 1.4s fade-in
    group.gain.exponentialRampToValueAtTime(1.0, ctx.currentTime + 1.4);
    group.connect(this.masterGain);
    this.activeGroupGain = group;

    if (ambience === 'cafe_restaurant') {
      // Multi-layered distant human chatter murmur (different formant bands & prime LFO periods)
      this.createFilteredBed(group, 'pink', 44, 'bandpass', 420, 0.85, 0.16, 17.3, 0.04, 29.1, 80);
      this.createFilteredBed(group, 'pink', 41, 'bandpass', 920, 1.15, 0.12, 13.7, 0.035, 23.3, 140);
      this.createFilteredBed(group, 'brown', 38, 'lowpass', 240, 0.6, 0.13, 37.9, 0.025);
      // Soft random ceramic/cutlery clinks & occasional steam hiss
      this.scheduleRandomEvent(() => this.playClink(group), 3800, 11500, 2200);
      this.scheduleRandomEvent(() => this.playClink(group), 7500, 18000, 6200);
      this.scheduleRandomEvent(() => this.playSteamHiss(group), 16000, 32000, 11000);
    } else if (ambience === 'street_traffic') {
      // Gentle city bed & breeze
      this.createFilteredBed(group, 'brown', 46, 'lowpass', 280, 0.6, 0.2, 23.7, 0.045, 31.3, 55);
      this.createFilteredBed(group, 'pink', 39, 'bandpass', 640, 0.7, 0.06, 19.1, 0.025, 27.7, 160);
      // Occasional distant passing cars
      this.scheduleRandomEvent(() => this.playCarPass(group), 5500, 13500, 1800);
    } else if (ambience === 'office_zoom') {
      // Quiet modern office room tone / soft AC
      this.createFilteredBed(group, 'brown', 43, 'lowpass', 180, 0.5, 0.14, 41.3, 0.02);
      this.createFilteredBed(group, 'pink', 37, 'bandpass', 580, 1.0, 0.045, 19.7, 0.015);
      // Soft distant keyboard typing bursts
      this.scheduleRandomEvent(() => this.playTypingBurst(group), 4200, 11000, 2600);
    } else if (ambience === 'market_queue') {
      // Indoor store hum + soft crowd wash
      this.createFilteredBed(group, 'brown', 42, 'lowpass', 220, 0.5, 0.15, 29.3, 0.025);
      this.createFilteredBed(group, 'pink', 45, 'bandpass', 680, 0.9, 0.095, 16.9, 0.03, 25.1, 110);
      // Distant checkout beeps
      this.scheduleRandomEvent(() => this.playMarketBeep(group), 5200, 14000, 3000);
    } else if (ambience === 'salon_barber') {
      // Warm cozy shop tone + soft murmur
      this.createFilteredBed(group, 'pink', 44, 'bandpass', 510, 0.9, 0.09, 21.3, 0.025, 33.1, 90);
      this.createFilteredBed(group, 'brown', 40, 'lowpass', 200, 0.6, 0.12, 31.7, 0.02);
      // Occasional soft scissor snips
      this.scheduleRandomEvent(() => this.playScissorSnip(group), 5000, 13000, 2400);
    } else if (ambience === 'home_apartment') {
      // Cozy quiet home room tone + muffled distant city
      this.createFilteredBed(group, 'brown', 47, 'lowpass', 170, 0.5, 0.13, 37.3, 0.02);
      this.createFilteredBed(group, 'pink', 39, 'lowpass', 420, 0.6, 0.035, 23.9, 0.012);
      // Occasional far-off soft car passing outside window
      this.scheduleRandomEvent(() => this.playCarPass(group), 15000, 30000, 9000);
    } else if (ambience === 'friends_gathering') {
      // Warm terrace/living room chatter + breeze
      this.createFilteredBed(group, 'pink', 46, 'bandpass', 460, 0.85, 0.14, 15.7, 0.038, 28.3, 95);
      this.createFilteredBed(group, 'pink', 42, 'bandpass', 1050, 1.2, 0.09, 19.9, 0.028, 31.9, 150);
      this.createFilteredBed(group, 'brown', 38, 'lowpass', 230, 0.5, 0.09, 29.9, 0.02);
      // Soft tea glass clinks
      this.scheduleRandomEvent(() => this.playTeaGlassClink(group), 6500, 16500, 3200);
    } else {
      // phone_line: subtle calm indoor bed
      this.createFilteredBed(group, 'brown', 42, 'lowpass', 210, 0.5, 0.1, 31.1, 0.018);
      this.createFilteredBed(group, 'pink', 36, 'bandpass', 620, 0.8, 0.03, 19.3, 0.01);
    }

    this.onStateChange?.(true, ambience);
  }

  public stop(quick = false): void {
    this.isPlaying = false;
    this.activeTimers.forEach((id) => window.clearTimeout(id));
    this.activeTimers = [];

    const prevGroup = this.activeGroupGain;
    const prevNodes = this.activeNodes;
    this.activeGroupGain = null;
    this.activeNodes = [];
    this.currentAmbience = null;

    if (this.ctx && prevGroup) {
      const now = this.ctx.currentTime;
      const fadeSec = quick ? 0.35 : 0.7;
      prevGroup.gain.cancelScheduledValues(now);
      prevGroup.gain.setValueAtTime(Math.max(0.0001, prevGroup.gain.value), now);
      prevGroup.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);
      window.setTimeout(() => {
        prevNodes.forEach((n) => {
          try {
            if ('stop' in n && typeof (n as OscillatorNode).stop === 'function') {
              (n as OscillatorNode).stop();
            }
            n.disconnect();
          } catch {
            // Already stopped
          }
        });
        try {
          prevGroup.disconnect();
        } catch {
          // Ignore
        }
      }, fadeSec * 1000 + 80);
    }

    if (!quick) {
      this.onStateChange?.(false, null);
    }
  }

  public playCue(): void {
    if (this.isMuted) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const tempVol = Math.max(0.18, Math.min(0.6, this.volume));
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09 * tempVol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  }
}

export const audioEngine = new ContextualAmbienceEngine();
