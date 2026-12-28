export type GameMode = 'sahne' | 'gizli' | 'yonetmen';

export type PlayerCount = 1 | 2 | 3 | 4;

export type TurnsPerPlayer = 2 | 3 | 4;

export type FlowMode = 'manual' | 'auto';

export type SpeedSetting = 'slow' | 'normal' | 'fast';

export type StagePhase =
  | 'SETUP'
  | 'BRIEFING'
  | 'PLAYING'
  | 'PAUSED'
  | 'GENRE_BRIEFING'
  | 'SUMMARY';

export type ModalType = 'none' | 'howto' | 'custom' | 'summary';

export interface PlayerTheme {
  index: 0 | 1 | 2 | 3;
  name: string;
  hex: string;
  spotlight: string;
  cardBg: string;
  cardText: string;
  badgeBg: string;
  badgeText: string;
  borderTint: string;
  accentText: string;
}

/**
 * Tüm senaryolarda 4 rol slotu dramatik arketip sırasına göre dizilir:
 * - roles[0]: Zor durumdaki / olayı başlatan / açıklaması gereken taraf (1 kişilik modda da bu oynanır)
 * - roles[1]: Karşı taraf / hesap soran / muhatap olan taraf
 * - roles[2]: İçeriden 3. kişi (arkadaş, suç ortağı, akraba, yancı)
 * - roles[3]: Dış göz / otorite / görevli / meraklı yabancı
 */
export interface ScenarioItem {
  title: string;
  text: string;
  soloText: string;
  roles: [string, string, string, string];
}

/**
 * Her janra, aynı sahnedeki 4 arketip role BİRBİRİNİ TAMAMLAYAN farklı yönelimler verir.
 * Böylece "Emaneti Kıran" şüpheli olurken "Eşyanın Sahibi" başkomiser olur; asla çakışmaz!
 */
export interface GenreItem {
  id: string;
  label: string;
  icon: string;
  summary: string;
  roleCues: [string, string, string, string];
}

export type EmotionGroup = 'ustun' | 'sikisan' | 'sinsi' | 'duygusal';

export interface EmotionItem {
  label: string;
  group: EmotionGroup;
}

export interface StageStep {
  word: string;
  /** 'yonetmen' modunda tur ortasında patlayan dramatik yönetmen müdahalesi */
  directorCue?: string;
}

export interface RecordingResult {
  url: string;
  ext: 'm4a' | 'webm';
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'info' | 'warning' | 'success';
}
