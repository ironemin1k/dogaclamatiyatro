export type GameMode = 'senaryo' | 'kopru' | 'duygu' | 'janra' | 'rol';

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

export type ModalType = 'none' | 'tips' | 'howto' | 'custom' | 'summary';

export interface ScenarioItem {
  role: string;
  text: string;
  soloText?: string;
  roles: string[];
}

export interface GenreItem {
  id: string;
  label: string;
  icon: string;
  hint: string;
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
