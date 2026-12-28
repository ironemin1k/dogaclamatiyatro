import {
  ChevronLeft,
  ChevronRight,
  Mic,
  Pause,
  Play,
  Users,
  Wind,
  X,
} from 'lucide-react';
import { CARD_COLORS, CARD_COLOR_CLASSES, MODE_META } from '../data/gameData';
import type {
  EmotionItem,
  FlowMode,
  GameMode,
  ScenarioItem,
  StagePhase,
} from '../types/game';

interface StageOverlayProps {
  phase: StagePhase;
  mode: GameMode;
  flowMode: FlowMode;
  multiplayer: boolean;
  countdown: number;
  items: (string | EmotionItem)[];
  scenario: ScenarioItem | null;
  stepIndex: number;
  stepElapsedMs: number;
  stepDurationMs: number;
  isRecordingLive: boolean;
  micLevel: number;
  onPauseToggle: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onJumpToStep: (idx: number) => void;
  onFinishEarly: () => void;
}

export function StageOverlay({
  phase,
  mode,
  flowMode,
  multiplayer,
  countdown,
  items,
  scenario,
  stepIndex,
  stepElapsedMs,
  stepDurationMs,
  isRecordingLive,
  micLevel,
  onPauseToggle,
  onPrevStep,
  onNextStep,
  onJumpToStep,
  onFinishEarly,
}: StageOverlayProps) {
  if (phase === 'SETUP' || phase === 'SUMMARY') return null;

  const total = items.length;
  const playerNum = (stepIndex % 2) + 1;
  const progressPct =
    flowMode === 'manual'
      ? total > 0
        ? ((stepIndex + 1) / total) * 100
        : 0
      : Math.min(100, (stepElapsedMs / Math.max(1, stepDurationMs)) * 100);

  const remainingSec = Math.max(0, Math.ceil((stepDurationMs - stepElapsedMs) / 1000));
  const isLastStep = stepIndex >= total - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto px-4 sm:px-7 py-4 sm:py-6 pt-safe pb-safe"
      style={{
        background:
          'radial-gradient(ellipse 85% 55% at 50% 0%, #4b2ec4 0%, #1a1040 68%, #130b30 100%)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Aktif sahne ekranı"
    >
      {/* Top HUD */}
      <header className="w-full max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2.5 mb-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13.5px] font-bold">
          <span className="text-white">{MODE_META[mode].stageTitle}</span>
          <span className="text-white/35" aria-hidden="true">·</span>
          <span className="text-white/85 tabular-nums">
            {phase === 'COUNTDOWN' ? 'Hazırlık' : `${stepIndex + 1} / ${total}`}
          </span>
          {multiplayer && phase !== 'COUNTDOWN' && (
            <>
              <span className="text-white/35" aria-hidden="true">·</span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12.5px] font-extrabold ${
                  playerNum === 1
                    ? 'bg-[#24c9f7] text-[#05202b]'
                    : 'bg-[#ff8f24] text-[#241000]'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Sıra: {playerNum}. Oyuncu</span>
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {isRecordingLive && (
            <div className="flex items-center gap-2 bg-black/30 px-3 py-1.5 rounded-xl text-[12px] font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5475] animate-rec-pulse shrink-0" />
              <Mic className="w-3.5 h-3.5 text-[#ff5475] shrink-0" />
              <span className="text-white/90">Kayıt</span>
              <div className="w-12 sm:w-14 h-2 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#18d470] transition-[width] duration-75"
                  style={{ width: `${micLevel}%` }}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onFinishEarly}
            className="min-h-[42px] px-4 rounded-xl bg-[#ff5475]/20 hover:bg-[#ff5475]/30 border border-[#ff5475]/50 text-white text-[13.5px] font-bold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426]"
          >
            <X className="w-4 h-4" />
            <span>Bitir</span>
          </button>
        </div>
      </header>

      {/* Center Stage */}
      <main className="flex-1 w-full max-w-4xl mx-auto flex flex-col items-center justify-center gap-5">
        {phase === 'COUNTDOWN' ? (
          <div className="text-center animate-stage-pop py-12" key={`cd-${countdown}`}>
            <p className="text-[17px] sm:text-[19px] font-bold text-[#24c9f7]">
              Rahat bir nefes al · Acele yok
            </p>
            <div className="font-display font-extrabold text-[88px] sm:text-[112px] leading-none text-[#ffd426] my-4 tabular-nums">
              {countdown}
            </div>
            <p className="text-[15px] text-white/70 max-w-sm mx-auto">
              Günlük hayatta nasıl konuşuyorsan öyle başla
            </p>
          </div>
        ) : (
          <>
            {/* Breath & Tempo Progress Bar */}
            <div className="w-full max-w-2xl bg-white/[0.08] rounded-2xl px-4 py-3">
              <div className="flex items-center justify-between gap-3 text-[12.5px] font-bold mb-2">
                <span className="inline-flex items-center gap-1.5 text-[#ffd426]">
                  <Wind className="w-4 h-4 shrink-0" />
                  <span>
                    Nefesini rahat tut ·{' '}
                    {flowMode === 'manual' ? 'Kendi Hızında' : 'Tempo Akışı'}
                  </span>
                </span>
                <span className="text-white/80 tabular-nums whitespace-nowrap">
                  {phase === 'PAUSED'
                    ? 'Duraklatıldı'
                    : flowMode === 'manual'
                      ? 'Baskısız'
                      : `${remainingSec} sn`}
                </span>
              </div>
              <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#24c9f7] to-[#ffd426] transition-[width] duration-150 ease-linear"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Mode Content */}
            {mode === 'senaryo' && scenario && (
              <>
                <div className="w-full max-w-3xl bg-[#160d3b]/85 border border-white/[0.14] rounded-3xl px-5 sm:px-8 py-6 text-center shadow-2xl">
                  <div className="text-[12.5px] font-extrabold text-[#24c9f7] tracking-wide mb-2">
                    {scenario.role}
                  </div>
                  <p className="font-display font-bold text-[21px] sm:text-[28px] leading-snug text-white text-balance">
                    {scenario.text}
                  </p>
                </div>

                <div className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
                  {items.map((item, i) => {
                    const label = typeof item === 'string' ? item : item.label;
                    const color = CARD_COLORS[i % CARD_COLORS.length];
                    const isActive = i === stepIndex;
                    const isDone = i < stepIndex;
                    return (
                      <button
                        key={`${label}-${i}`}
                        type="button"
                        onClick={() => onJumpToStep(i)}
                        className={`min-h-[60px] px-3 py-3.5 rounded-2xl text-[15px] sm:text-[16px] font-extrabold text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          isActive
                            ? `${CARD_COLOR_CLASSES[color]} scale-[1.03] shadow-xl ring-2 ring-white`
                            : isDone
                              ? 'bg-[#18d470]/20 text-white ring-1 ring-[#18d470]/45'
                              : 'bg-white/[0.08] text-white/55 hover:bg-white/[0.14] hover:text-white/85'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {mode === 'kopru' && (
              <>
                <p className="text-[15px] sm:text-[16px] font-bold text-[#ffd426] text-center">
                  Yanan ifadeyi önceki cümlene bağla ve akıcı konuş
                </p>
                <div className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {items.map((item, i) => {
                    const label = typeof item === 'string' ? item : item.label;
                    const color = CARD_COLORS[i % CARD_COLORS.length];
                    const isActive = i === stepIndex;
                    const isDone = i < stepIndex;
                    return (
                      <button
                        key={`${label}-${i}`}
                        type="button"
                        onClick={() => onJumpToStep(i)}
                        className={`min-h-[72px] px-3.5 py-4 rounded-2xl text-[16px] sm:text-[17px] font-extrabold text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          isActive
                            ? `${CARD_COLOR_CLASSES[color]} scale-[1.04] shadow-xl ring-2 ring-white`
                            : isDone
                              ? 'bg-[#18d470]/20 text-white ring-1 ring-[#18d470]/45'
                              : 'bg-white/[0.08] text-white/55 hover:bg-white/[0.14] hover:text-white/85'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {mode === 'duygu' && scenario && (() => {
              const emotion = items[stepIndex] as EmotionItem;
              return (
                <div
                  key={`em-${stepIndex}`}
                  className="w-full max-w-3xl bg-[#160d3b]/85 border border-white/[0.14] rounded-3xl px-5 sm:px-9 py-7 text-center shadow-2xl animate-stage-pop"
                >
                  <div className="text-[12.5px] font-extrabold text-[#24c9f7] tracking-wide mb-2">
                    {scenario.role}
                  </div>
                  <p className="font-display font-bold text-[21px] sm:text-[29px] leading-snug text-white text-balance mb-5">
                    {scenario.text}
                  </p>
                  {emotion && (
                    <>
                      <div className="inline-flex items-center justify-center bg-[#ff8f24] text-[#241000] px-5 py-2.5 rounded-2xl text-[17px] sm:text-[19px] font-extrabold shadow-lg">
                        {emotion.label}
                      </div>
                      <p className="mt-3.5 text-[14.5px] text-white/75 font-semibold">
                        İpucu: {emotion.hint}
                      </p>
                    </>
                  )}
                </div>
              );
            })()}

            {mode === 'nefes' && (() => {
              const phrase = typeof items[stepIndex] === 'string' ? items[stepIndex] : '';
              return (
                <div
                  key={`ph-${stepIndex}`}
                  className="w-full max-w-3xl bg-[#160d3b]/85 border border-white/[0.14] rounded-3xl px-5 sm:px-9 py-9 text-center shadow-2xl animate-stage-pop"
                >
                  <div className="text-[12.5px] font-extrabold text-[#24c9f7] tracking-wide mb-3">
                    Nefes durağında (·) duraksa, yumuşak devam et
                  </div>
                  <p className="font-display font-bold text-[24px] sm:text-[34px] leading-snug text-[#fff3c4] text-balance mb-4">
                    “{phrase}”
                  </p>
                  <p className="text-[14px] text-white/65">
                    İstersen cümleyi önce yavaş, sonra normal konuşma hızında iki kez söyle.
                  </p>
                </div>
              );
            })()}
          </>
        )}
      </main>

      {/* Bottom Stage Controls */}
      {phase !== 'COUNTDOWN' && (
        <footer className="w-full max-w-2xl mx-auto mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onPrevStep}
            disabled={stepIndex === 0}
            className="min-h-[50px] px-5 rounded-2xl bg-white/[0.1] hover:bg-white/[0.16] disabled:opacity-35 disabled:cursor-not-allowed text-white text-[15px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426]"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Önceki</span>
          </button>

          <button
            type="button"
            onClick={onPauseToggle}
            className="min-h-[50px] px-5 rounded-2xl bg-white/[0.12] hover:bg-white/[0.18] text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426]"
          >
            {phase === 'PAUSED' ? (
              <>
                <Play className="w-4 h-4" fill="currentColor" />
                <span>Devam Et</span>
              </>
            ) : (
              <>
                <Pause className="w-4 h-4" fill="currentColor" />
                <span>Duraklat</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onNextStep}
            className="min-h-[50px] flex-1 sm:flex-initial sm:min-w-[190px] px-6 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] text-[15.5px] font-extrabold inline-flex items-center justify-center gap-1.5 shadow-lg transition-transform duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>{isLastStep ? 'Turu Tamamla' : 'Sonraki Kart'}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </footer>
      )}
    </div>
  );
}
