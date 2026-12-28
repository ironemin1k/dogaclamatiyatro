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
  /** Bu senaryoya özel, ince hesaplı ve sinerjik ifadeler */
  words: string[];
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
  word: string;
  emotion: EmotionItem;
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
