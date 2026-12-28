import {
  Clapperboard,
  Drama,
  Mic,
  MicOff,
  Play,
  Puzzle,
  Smile,
  UserCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MODE_META } from '../data/gameData';
import type {
  EmotionCategory,
  FlowMode,
  GameMode,
  PlayerCount,
  SpeedSetting,
} from '../types/game';

interface DeckPanelProps {
  mode: GameMode;
  onModeChange: (mode: GameMode) => void;
  playerCount: PlayerCount;
  onPlayerCountChange: (count: PlayerCount) => void;
  flowMode: FlowMode;
  onFlowModeChange: (val: FlowMode) => void;
  speed: SpeedSetting;
  onSpeedChange: (val: SpeedSetting) => void;
  cardCount: number;
  onCardCountChange: (val: number) => void;
  emotionCategory: EmotionCategory | 'all';
  onEmotionCategoryChange: (cat: EmotionCategory | 'all') => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  recEnabled: boolean;
  onToggleRec: () => void;
  onStart: () => void;
}

const MODE_OPTIONS: { id: GameMode; label: string; icon: typeof Drama }[] = [
  { id: 'senaryo', label: 'Doğaçlama', icon: Drama },
  { id: 'janra', label: 'Janra', icon: Clapperboard },
  { id: 'rol', label: 'Roller', icon: UserCheck },
  { id: 'kopru', label: 'Köprü', icon: Puzzle },
  { id: 'duygu', label: 'Duygu', icon: Smile },
];

const EMOTION_CATS: { id: EmotionCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'enerji', label: 'Enerji' },
  { id: 'sosyal', label: 'Sosyal' },
  { id: 'komedi', label: 'Mizah' },
  { id: 'dramatik', label: 'Dram' },
];

export function DeckPanel({
  mode,
  onModeChange,
  playerCount,
  onPlayerCountChange,
  flowMode,
  onFlowModeChange,
  speed,
  onSpeedChange,
  cardCount,
  onCardCountChange,
  emotionCategory,
  onEmotionCategoryChange,
  soundEnabled,
  onToggleSound,
  recEnabled,
  onToggleRec,
  onStart,
}: DeckPanelProps) {
  return (
    <div className="w-full max-w-[560px] 2xl:max-w-[700px] mx-auto bg-[#261959]/80 backdrop-blur-md border border-white/[0.09] rounded-3xl p-5 sm:p-7 2xl:p-10 shadow-[0_20px_50px_rgba(10,5,32,0.42)] flex flex-col gap-5 sm:gap-6 2xl:gap-7">
      {/* 1. Player Count */}
      <div>
        <div className="text-[12px] 2xl:text-[14px] font-bold uppercase tracking-wider text-white/50 mb-2">
          Kişi
        </div>
        <div className="grid grid-cols-4 gap-2" role="group" aria-label="Oyuncu sayısı">
          {([1, 2, 3, 4] as PlayerCount[]).map((cnt) => {
            const active = playerCount === cnt;
            return (
              <button
                key={cnt}
                type="button"
                onClick={() => onPlayerCountChange(cnt)}
                aria-pressed={active}
                className={`min-h-[50px] 2xl:min-h-[62px] rounded-2xl text-[16px] 2xl:text-[20px] font-extrabold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] ${
                  active
                    ? 'bg-[#ffd426] text-[#24145c] shadow-lg'
                    : 'bg-[#170e3b] text-white/75 hover:text-white hover:bg-white/[0.1]'
                }`}
              >
                {cnt}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Game Mode */}
      <div>
        <div className="text-[12px] 2xl:text-[14px] font-bold uppercase tracking-wider text-white/50 mb-2">
          Mod
        </div>
        <div
          className="grid grid-cols-3 sm:grid-cols-5 gap-2"
          role="tablist"
          aria-label="Oyun modu"
        >
          {MODE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                title={MODE_META[opt.id].stageTitle}
                onClick={() => onModeChange(opt.id)}
                className={`min-h-[64px] 2xl:min-h-[78px] flex flex-col items-center justify-center gap-1.5 px-2 rounded-2xl border text-[12.5px] 2xl:text-[15.5px] font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] ${
                  active
                    ? 'bg-[#24c9f7]/20 border-[#24c9f7] text-white'
                    : 'bg-[#170e3b] border-transparent text-white/65 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                <Icon className="w-[18px] h-[18px] 2xl:w-5 2xl:h-5 shrink-0" />
                <span className="truncate">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Emotion Group when Duygu mode is selected */}
      {mode === 'duygu' && (
        <div>
          <div className="text-[12px] 2xl:text-[14px] font-bold uppercase tracking-wider text-white/50 mb-2">
            Grup
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Duygu grubu">
            {EMOTION_CATS.map((cat) => {
              const active = emotionCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onEmotionCategoryChange(cat.id)}
                  aria-pressed={active}
                  className={`min-h-[42px] 2xl:min-h-[50px] px-4 rounded-xl text-[13.5px] 2xl:text-[16px] font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] ${
                    active
                      ? 'bg-white text-[#1e124d] shadow-md'
                      : 'bg-[#170e3b] text-white/70 hover:text-white hover:bg-white/[0.1]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Compact settings row */}
      <div className={`grid gap-2.5 ${flowMode === 'auto' ? 'grid-cols-3' : 'grid-cols-2'}`}>
        <label className="bg-[#170e3b] rounded-xl px-3.5 py-2.5 flex flex-col cursor-pointer focus-within:ring-4 focus-within:ring-[#24c9f7]">
          <span className="text-[11px] 2xl:text-[12.5px] font-semibold text-white/45">Akış</span>
          <select
            value={flowMode}
            onChange={(e) => onFlowModeChange(e.target.value as FlowMode)}
            className="bg-transparent text-[14px] 2xl:text-[16.5px] font-bold text-white outline-none cursor-pointer min-h-[26px]"
          >
            <option value="manual" className="bg-[#231557]">Manuel</option>
            <option value="auto" className="bg-[#231557]">Otomatik</option>
          </select>
        </label>

        {flowMode === 'auto' && (
          <label className="bg-[#170e3b] rounded-xl px-3.5 py-2.5 flex flex-col cursor-pointer focus-within:ring-4 focus-within:ring-[#24c9f7]">
            <span className="text-[11px] 2xl:text-[12.5px] font-semibold text-white/45">Süre</span>
            <select
              value={speed}
              onChange={(e) => onSpeedChange(e.target.value as SpeedSetting)}
              className="bg-transparent text-[14px] 2xl:text-[16.5px] font-bold text-white outline-none cursor-pointer min-h-[26px]"
            >
              <option value="slow" className="bg-[#231557]">12 sn</option>
              <option value="normal" className="bg-[#231557]">8.5 sn</option>
              <option value="fast" className="bg-[#231557]">5.5 sn</option>
            </select>
          </label>
        )}

        <label className="bg-[#170e3b] rounded-xl px-3.5 py-2.5 flex flex-col cursor-pointer focus-within:ring-4 focus-within:ring-[#24c9f7]">
          <span className="text-[11px] 2xl:text-[12.5px] font-semibold text-white/45">Kart</span>
          <select
            value={cardCount}
            onChange={(e) => onCardCountChange(Number(e.target.value))}
            className="bg-transparent text-[14px] 2xl:text-[16.5px] font-bold text-white outline-none cursor-pointer min-h-[26px]"
          >
            <option value={4} className="bg-[#231557]">4</option>
            <option value={6} className="bg-[#231557]">6</option>
            <option value={8} className="bg-[#231557]">8</option>
            <option value={10} className="bg-[#231557]">10</option>
          </select>
        </label>
      </div>

      {/* 4. Launch Actions (Sound toggle + Mic toggle + BIG START) */}
      <div className="flex items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Ses efektleri açık' : 'Ses efektleri kapalı'}
          title={soundEnabled ? 'Ses açık' : 'Ses kapalı'}
          className={`w-14 h-14 2xl:w-[70px] 2xl:h-[70px] rounded-2xl border flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] ${
            soundEnabled
              ? 'bg-[#170e3b] border-white/[0.1] text-[#24c9f7] hover:text-white'
              : 'bg-[#170e3b] border-white/[0.08] text-white/35 hover:text-white/70'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="w-5 h-5 2xl:w-6 2xl:h-6" />
          ) : (
            <VolumeX className="w-5 h-5 2xl:w-6 2xl:h-6" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleRec}
          aria-pressed={recEnabled}
          aria-label={recEnabled ? 'Ses kaydı açık' : 'Ses kaydı kapalı'}
          title={recEnabled ? 'Ses kaydı açık' : 'Ses kaydını aç'}
          className={`w-14 h-14 2xl:w-[70px] 2xl:h-[70px] rounded-2xl border flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] ${
            recEnabled
              ? 'bg-[#ff5475]/20 border-[#ff5475] text-[#ff5475]'
              : 'bg-[#170e3b] border-white/[0.1] text-white/50 hover:text-white'
          }`}
        >
          {recEnabled ? (
            <Mic className="w-5 h-5 2xl:w-6 2xl:h-6 animate-rec-pulse" />
          ) : (
            <MicOff className="w-5 h-5 2xl:w-6 2xl:h-6" />
          )}
        </button>

        <button
          type="button"
          onClick={onStart}
          className="flex-1 min-h-[56px] 2xl:min-h-[70px] rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-display text-[21px] 2xl:text-[26px] font-extrabold inline-flex items-center justify-center gap-2.5 shadow-[0_12px_28px_rgba(255,212,38,0.28)] transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          <Play className="w-5 h-5 2xl:w-6 2xl:h-6" fill="currentColor" />
          <span>BAŞLA</span>
        </button>
      </div>
    </div>
  );
}
