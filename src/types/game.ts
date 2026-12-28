export type GameMode = 'senaryo' | 'kopru' | 'duygu' | 'nefes';

export type FlowMode = 'manual' | 'auto';

export type SpeedSetting = 'slow' | 'normal' | 'fast';

export type StagePhase = 'SETUP' | 'COUNTDOWN' | 'PLAYING' | 'PAUSED' | 'SUMMARY';

export type ModalType = 'none' | 'tips' | 'howto' | 'custom' | 'summary';

export type BeatType = 'lofi' | 'metronome' | 'breath' | 'funk' | 'ambient' | 'silent';

export interface BeatItem {
  id: string;
  name: string;
  desc: string;
  bpm: number;
  icon: string;
  type: BeatType;
}

export interface ScenarioItem {
  role: string;
  text: string;
}

export interface DeckItem {
  id: string;
  title: string;
  sub: string;
  words: string[];
  scenarios: ScenarioItem[];
}

export interface EmotionItem {
  label: string;
  hint: string;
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
