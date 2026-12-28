export type GameMode = 'senaryo' | 'kopru' | 'duygu' | 'janra' | 'rol';

export type PlayerCount = 1 | 2 | 3 | 4;

export type FlowMode = 'manual' | 'auto';

export type SpeedSetting = 'slow' | 'normal' | 'fast';

/**
 * Akış aşamaları:
 * - SETUP: Ana kurulum ekranı
 * - BRIEFING: Önce durumu / rolleri / ortamı sakin sakin okuma & anlama ekranı ("Anladım" veya yeterli süre)
 * - PLAYING: Kartlar / kelimeler / duygular ekrana gelir
 * - PAUSED: Duraklatıldı
 * - GENRE_BRIEFING: Janra Tekrarı modunda 2. tur için yeni film/dizi janrasını duyuran ara ekran
 * - SUMMARY: Tur sonu özeti + ses kaydı + "Başka Janrayla Tekrar Oyna"
 */
export type StagePhase =
  | 'SETUP'
  | 'BRIEFING'
  | 'PLAYING'
  | 'PAUSED'
  | 'GENRE_BRIEFING'
  | 'SUMMARY';

export type ModalType = 'none' | 'tips' | 'howto' | 'custom' | 'summary';

export type AmbienceType =
  | 'cafe_restaurant'
  | 'small_cafe'
  | 'street_traffic'
  | 'office_zoom'
  | 'market_queue'
  | 'friends_gathering'
  | 'home_apartment'
  | 'salon_barber'
  | 'hospital'
  | 'rain_night'
  | 'phone_line'
  | 'subway_station';

export interface AmbienceMeta {
  id: AmbienceType;
  label: string;
  shortLabel: string;
  icon: string;
  file: string;
  sourceLabel: string;
}

export interface ScenarioItem {
  role: string;
  text: string;
  /** Tek kişilik oynarken gösterilen alternatif/uyarlanmış metin (opsiyonel) */
  soloText?: string;
  /** 1-4 kişiye göre atanacak karakter rolleri (sırayla kullanılır) */
  roles: string[];
  ambience: AmbienceType;
}

export interface GenreItem {
  id: string;
  label: string;
  icon: string;
  hint: string;
  /** İsteğe bağlı: Bu janra geldiğinde arka plan atmosferi de değişebilir */
  ambience?: AmbienceType;
}

export interface DeckItem {
  id: string;
  title: string;
  sub: string;
  words: string[];
  scenarios: ScenarioItem[];
}

export type EmotionCategory = 'enerji' | 'sosyal' | 'komedi' | 'dramatik';

export interface EmotionItem {
  label: string;
  hint: string;
  category: EmotionCategory;
}

export interface TipItem {
  title: string;
  body: string;
}

export type CardColorToken = 'orange' | 'cyan' | 'yellow' | 'green';

export interface RecordingResult {
  url: string;
  ext: 'm4a' | 'webm';
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'info' | 'warning' | 'success';
}
