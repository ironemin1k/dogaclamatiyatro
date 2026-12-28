export type GameMode = 'senaryo' | 'kopru' | 'duygu';

export type FlowMode = 'manual' | 'auto';

export type SpeedSetting = 'slow' | 'normal' | 'fast';

export type StagePhase = 'SETUP' | 'COUNTDOWN' | 'PLAYING' | 'PAUSED' | 'SUMMARY';

export type ModalType = 'none' | 'tips' | 'howto' | 'custom' | 'summary';

export type AmbienceType =
  | 'cafe_restaurant'
  | 'street_traffic'
  | 'office_zoom'
  | 'market_queue'
  | 'salon_barber'
  | 'home_apartment'
  | 'friends_gathering'
  | 'phone_line';

export interface AmbienceMeta {
  id: AmbienceType;
  label: string;
  shortLabel: string;
  icon: string;
}

export interface ScenarioItem {
  role: string;
  text: string;
  ambience: AmbienceType;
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
