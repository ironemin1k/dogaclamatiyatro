export type GameMode = 'sahne' | 'abc' | 'yarim' | 'terskose';

export type PlayerCount = 1 | 2 | 3 | 4;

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

export interface ScenarioItem {
  title: string;
  text: string;
  soloText: string;
  roles: string[];
}

export interface GenreItem {
  id: string;
  label: string;
  icon: string;
  hint: string;
}

export interface EmotionItem {
  label: string;
}

export interface StageStep {
  /** Ana dev kart içeriği (kelime / harf / yarım cümle / kelime) */
  main: string;
  /** Ana kartın altında 2 boyut küçük görünen büyük duygu veya sabotaj */
  sub: string;
  /** Küçük üst bağlam rozeti (sadece ABC / Ters Köşe gibi modlarda gerekiyorsa) */
  tag?: string;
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
