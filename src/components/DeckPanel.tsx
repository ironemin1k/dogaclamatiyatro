import {
  Clapperboard,
  Drama,
  EyeOff,
  Mic,
  MicOff,
  Monitor,
  Play,
  Radio,
  Smartphone,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ReactNode } from 'react';
import {
  getTotalCardCount,
  getTotalRadioTurns,
  MODE_META,
  PLAYER_THEMES,
} from '../data/gameData';
import type {
  FlowMode,
  GameMode,
  PlayerCount,
  SpeedSetting,
  TurnsPerPlayer,
} from '../types/game';

interface DeckPanelProps {
  mode: GameMode;
  onModeChange: (mode: GameMode) => void;
  playerCount: PlayerCount;
  onPlayerCountChange: (count: PlayerCount) => void;
  turnsPerPlayer: TurnsPerPlayer;
  onTurnsPerPlayerChange: (val: TurnsPerPlayer) => void;
  flowMode: FlowMode;
  onFlowModeChange: (val: FlowMode) => void;
  speed: SpeedSetting;
  onSpeedChange: (val: SpeedSetting) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  recEnabled: boolean;
  onToggleRec: () => void;
  onStart: () => void;
  multiEnabled: boolean;
  onMultiChange: (val: boolean) => void;
  lobby?: ReactNode;
  startDisabled?: boolean;
  startHint?: string;
}

const MODE_OPTIONS: { id: GameMode; icon: typeof Drama }[] = [
  { id: 'sahne', icon: Drama },
  { id: 'radyo', icon: Radio },
  { id: 'gizli', icon: EyeOff },
  { id: 'yonetmen', icon: Clapperboard },
];

export function DeckPanel({
  mode,
  onModeChange,
  playerCount,
  onPlayerCountChange,
  turnsPerPlayer,
  onTurnsPerPlayerChange,
  flowMode,
  onFlowModeChange,
  speed,
  onSpeedChange,
  soundEnabled,
  onToggleSound,
  recEnabled,
  onToggleRec,
  onStart,
  multiEnabled,
  onMultiChange,
  lobby,
  startDisabled = false,
  startHint,
}: DeckPanelProps) {
  return (
    <div className="w-full max-w-[540px] 2xl:max-w-[680px] mx-auto bg-[#161c28]/90 backdrop-blur-md border border-white/[0.08] rounded-3xl p-6 sm:p-8 2xl:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.5)] flex flex-col gap-5 sm:gap-6 2xl:gap-7">
      {/* 0. Tek ekran / herkes kendi telefonunda */}
      <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-[#0e121a] rounded-2xl border border-white/[0.06]" role="group" aria-label="Oynama şekli">
        {[
          { val: false, label: 'Tek Ekran', icon: Monitor },
          { val: true, label: 'Herkes Kendi Telefonunda', icon: Smartphone },
        ].map((opt) => {
          const Icon = opt.icon;
          const active = multiEnabled === opt.val;
          return (
            <button
              key={String(opt.val)}
              type="button"
              onClick={() => onMultiChange(opt.val)}
              aria-pressed={active}
              className={`min-h-[46px] 2xl:min-h-[56px] rounded-xl px-2 text-[13px] 2xl:text-[15.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727] ${
                active ? 'bg-[#f5b727] text-[#1c1200]' : 'text-white/65 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="leading-tight">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {multiEnabled && lobby}

      {/* 1. Player Count + Signature Color Preview */}
      {!multiEnabled && (
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[12px] 2xl:text-[14px] font-bold uppercase tracking-wider text-white/50">
            Oyuncu Sayısı
          </span>
          <div className="flex items-center gap-2">
            {Array.from({ length: playerCount }, (_, idx) => {
              const theme = PLAYER_THEMES[idx];
              return (
                <span
                  key={theme.name}
                  className="inline-flex items-center gap-1 text-[11.5px] 2xl:text-[13.5px] font-bold text-white/75"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: theme.hex }}
                  />
                  <span className="hidden sm:inline">{idx + 1}.</span>
                </span>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2.5" role="group" aria-label="Oyuncu sayısı">
          {([1, 2, 3, 4] as PlayerCount[]).map((cnt) => {
            const active = playerCount === cnt;
            return (
              <button
                key={cnt}
                type="button"
                onClick={() => onPlayerCountChange(cnt)}
                aria-pressed={active}
                className={`min-h-[52px] 2xl:min-h-[66px] rounded-2xl text-[17px] 2xl:text-[22px] font-extrabold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727] ${
                  active
                    ? 'bg-[#f5b727] text-[#1c1200] shadow-lg'
                    : 'bg-[#0e121a] border border-white/[0.06] text-white/75 hover:text-white hover:bg-white/[0.07]'
                }`}
              >
                {cnt} Kişi
              </button>
            );
          })}
        </div>
      </div>
      )}

      {/* 2. Mode Picker */}
      <div>
        <div className="text-[12px] 2xl:text-[14px] font-bold uppercase tracking-wider text-white/50 mb-2">
          Oyun Modu
        </div>
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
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
                onClick={() => onModeChange(opt.id)}
                className={`min-h-[66px] 2xl:min-h-[80px] flex flex-col items-center justify-center gap-1.5 px-2 rounded-2xl border text-[12.5px] 2xl:text-[15.5px] font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727] ${
                  active
                    ? 'bg-[#29c5f6]/16 border-[#29c5f6] text-white'
                    : 'bg-[#0e121a] border-white/[0.06] text-white/65 hover:text-white hover:bg-white/[0.07]'
                }`}
              >
                <Icon
                  className={`w-[19px] h-[19px] 2xl:w-6 2xl:h-6 shrink-0 ${
                    active ? 'text-[#29c5f6]' : 'text-white/60'
                  }`}
                />
                <span className="truncate max-w-full">{MODE_META[opt.id].label}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[12.5px] 2xl:text-[15px] text-white/60 leading-snug">
          {MODE_META[mode].shortDesc}
        </p>
      </div>

      {/* 3. Turn & Flow Settings */}
      {mode === 'radyo' ? (
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-[#0e121a] border border-white/[0.06] rounded-xl px-3.5 py-2.5 flex flex-col justify-center">
            <span className="text-[11px] 2xl:text-[12.5px] font-semibold text-white/45">
              Spiker Geçişi
            </span>
            <span className="text-[14px] 2xl:text-[17px] font-bold text-[#f5b727] min-h-[28px] flex items-center">
              3–15 sn Rastgele
            </span>
          </div>

          <label className="bg-[#0e121a] border border-white/[0.06] rounded-xl px-3.5 py-2.5 flex flex-col cursor-pointer focus-within:ring-4 focus-within:ring-[#29c5f6]">
            <span className="text-[11px] 2xl:text-[12.5px] font-semibold text-white/45">
              Yayın Uzunluğu
            </span>
            <select
              value={turnsPerPlayer}
              onChange={(e) => onTurnsPerPlayerChange(Number(e.target.value) as TurnsPerPlayer)}
              className="bg-transparent text-[14px] 2xl:text-[17px] font-bold text-white outline-none cursor-pointer min-h-[28px]"
            >
              {([2, 3, 4] as TurnsPerPlayer[]).map((t) => {
                const total = getTotalRadioTurns(playerCount, t);
                return (
                  <option key={t} value={t} className="bg-[#161c28]">
                    {total} Frekans Geçişi
                  </option>
                );
              })}
            </select>
          </label>
        </div>
      ) : (
        <div className={`grid gap-2.5 ${flowMode === 'auto' ? 'grid-cols-3' : 'grid-cols-2'}`}>
          <label className="bg-[#0e121a] border border-white/[0.06] rounded-xl px-3.5 py-2.5 flex flex-col cursor-pointer focus-within:ring-4 focus-within:ring-[#29c5f6]">
            <span className="text-[11px] 2xl:text-[12.5px] font-semibold text-white/45">Akış</span>
            <select
              value={flowMode}
              onChange={(e) => onFlowModeChange(e.target.value as FlowMode)}
              className="bg-transparent text-[14px] 2xl:text-[17px] font-bold text-white outline-none cursor-pointer min-h-[28px]"
            >
              <option value="manual" className="bg-[#161c28]">Manuel</option>
              <option value="auto" className="bg-[#161c28]">Otomatik</option>
            </select>
          </label>

          {flowMode === 'auto' && (
            <label className="bg-[#0e121a] border border-white/[0.06] rounded-xl px-3.5 py-2.5 flex flex-col cursor-pointer focus-within:ring-4 focus-within:ring-[#29c5f6]">
              <span className="text-[11px] 2xl:text-[12.5px] font-semibold text-white/45">Süre</span>
              <select
                value={speed}
                onChange={(e) => onSpeedChange(e.target.value as SpeedSetting)}
                className="bg-transparent text-[14px] 2xl:text-[17px] font-bold text-white outline-none cursor-pointer min-h-[28px]"
              >
                <option value="slow" className="bg-[#161c28]">20 sn</option>
                <option value="normal" className="bg-[#161c28]">15 sn</option>
                <option value="fast" className="bg-[#161c28]">10 sn</option>
              </select>
            </label>
          )}

          <label className="bg-[#0e121a] border border-white/[0.06] rounded-xl px-3.5 py-2.5 flex flex-col cursor-pointer focus-within:ring-4 focus-within:ring-[#29c5f6]">
            <span className="text-[11px] 2xl:text-[12.5px] font-semibold text-white/45">
              {playerCount === 1 ? 'Kart Sayısı' : 'Kişi Başı Söz'}
            </span>
            <select
              value={turnsPerPlayer}
              onChange={(e) => onTurnsPerPlayerChange(Number(e.target.value) as TurnsPerPlayer)}
              className="bg-transparent text-[14px] 2xl:text-[17px] font-bold text-white outline-none cursor-pointer min-h-[28px]"
            >
              {([2, 3, 4] as TurnsPerPlayer[]).map((t) => {
                const total = getTotalCardCount(playerCount, t);
                return (
                  <option key={t} value={t} className="bg-[#161c28]">
                    {playerCount === 1 ? `${total} Kart` : `${t} Tur (${total} Kart)`}
                  </option>
                );
              })}
            </select>
          </label>
        </div>
      )}

      {/* 4. Launch Actions */}
      <div className="flex items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Ses açık' : 'Ses kapalı'}
          title={soundEnabled ? 'Ses açık' : 'Ses kapalı'}
          className={`w-14 h-14 2xl:w-[70px] 2xl:h-[70px] rounded-2xl border flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727] ${
            soundEnabled
              ? 'bg-[#0e121a] border-white/[0.1] text-[#29c5f6] hover:text-white'
              : 'bg-[#0e121a] border-white/[0.06] text-white/35 hover:text-white/70'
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
          aria-label={recEnabled ? 'Kayıt açık' : 'Kayıt kapalı'}
          title={recEnabled ? 'Kayıt açık' : 'Ses kaydını aç'}
          className={`w-14 h-14 2xl:w-[70px] 2xl:h-[70px] rounded-2xl border flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727] ${
            recEnabled
              ? 'bg-[#ff5475]/20 border-[#ff5475] text-[#ff5475]'
              : 'bg-[#0e121a] border-white/[0.1] text-white/50 hover:text-white'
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
          disabled={startDisabled}
          className="flex-1 min-h-[58px] 2xl:min-h-[70px] rounded-2xl bg-[#f5b727] hover:bg-[#ffc642] disabled:opacity-35 disabled:hover:bg-[#f5b727] text-[#1c1200] font-display text-[22px] 2xl:text-[26px] font-extrabold inline-flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(245,183,39,0.25)] transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          <Play className="w-5 h-5 2xl:w-6 2xl:h-6" fill="currentColor" />
          <span>BAŞLA</span>
        </button>
      </div>
      {startHint && (
        <p className="-mt-2 text-center text-[12.5px] 2xl:text-[15px] font-semibold text-white/50">{startHint}</p>
      )}
    </div>
  );
}
