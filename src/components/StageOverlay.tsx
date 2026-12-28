import {
  ChevronLeft,
  ChevronRight,
  Mic,
  Pause,
  Play,
  Timer,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AMBIENCE_META,
  CARD_COLORS,
  CARD_COLOR_CLASSES,
  EMOTION_CATEGORY_LABELS,
  MODE_META,
} from '../data/gameData';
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
  ambienceEnabled: boolean;
  onToggleAmbience: () => void;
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
  ambienceEnabled,
  onToggleAmbience,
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
  const ambienceMeta = scenario ? AMBIENCE_META[scenario.ambience] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto px-4 sm:px-8 2xl:px-14 py-4 sm:py-6 2xl:py-9 pt-safe pb-safe"
      style={{
        background:
          'radial-gradient(ellipse 85% 55% at 50% 0%, #4b2ec4 0%, #1a1040 68%, #130b30 100%)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Aktif sahne ekranı"
    >
      {/* Top HUD */}
      <header className="w-full max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2.5 mb-5 2xl:mb-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] 2xl:text-[18px] font-bold">
          <span className="text-white">{MODE_META[mode].stageTitle}</span>
          <span className="text-white/35" aria-hidden="true">·</span>
          <span className="text-white/85 tabular-nums">
            {phase === 'COUNTDOWN' ? 'Hazırlık' : `${stepIndex + 1} / ${total}`}
          </span>
          {multiplayer && phase !== 'COUNTDOWN' && (
            <>
              <span className="text-white/35" aria-hidden="true">·</span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12.5px] 2xl:text-[16px] font-extrabold ${
                  playerNum === 1
                    ? 'bg-[#24c9f7] text-[#05202b]'
                    : 'bg-[#ff8f24] text-[#241000]'
                }`}
              >
                <Users className="w-3.5 h-3.5 2xl:w-4 2xl:h-4" />
                <span>Sıra: {playerNum}. Oyuncu</span>
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Live contextual ambience toggle */}
          {ambienceMeta && (
            <button
              type="button"
              onClick={onToggleAmbience}
              aria-label={ambienceEnabled ? 'Ortam sesini sustur' : 'Ortam sesini aç'}
              className={`min-h-[42px] 2xl:min-h-[52px] px-3 sm:px-3.5 rounded-xl border text-[12.5px] 2xl:text-[15.5px] font-bold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] ${
                ambienceEnabled
                  ? 'bg-white/[0.1] border-white/[0.14] text-white/90 hover:bg-white/[0.16]'
                  : 'bg-black/25 border-white/[0.08] text-white/45 hover:text-white/75'
              }`}
            >
              {ambienceEnabled ? (
                <Volume2 className="w-4 h-4 2xl:w-5 2xl:h-5 text-[#24c9f7] shrink-0" />
              ) : (
                <VolumeX className="w-4 h-4 2xl:w-5 2xl:h-5 shrink-0" />
              )}
              <span className="hidden sm:inline whitespace-nowrap">
                {ambienceMeta.shortLabel}
              </span>
            </button>
          )}

          {isRecordingLive && (
            <div className="flex items-center gap-2 bg-black/30 px-3 py-1.5 rounded-xl text-[12px] 2xl:text-[15px] font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5475] animate-rec-pulse shrink-0" />
              <Mic className="w-3.5 h-3.5 text-[#ff5475] shrink-0" />
              <span className="hidden sm:inline text-white/90">Kayıt</span>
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
            className="min-h-[42px] 2xl:min-h-[52px] px-4 2xl:px-5 rounded-xl bg-[#ff5475]/20 hover:bg-[#ff5475]/30 border border-[#ff5475]/50 text-white text-[13.5px] 2xl:text-[17px] font-bold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            <X className="w-4 h-4 2xl:w-5 2xl:h-5" />
            <span>Bitir</span>
          </button>
        </div>
      </header>

      {/* Center Stage */}
      <main className="flex-1 w-full max-w-5xl 2xl:max-w-6xl mx-auto flex flex-col items-center justify-center gap-5 2xl:gap-8">
        {phase === 'COUNTDOWN' ? (
          <div className="text-center animate-stage-pop py-12" key={`cd-${countdown}`}>
            <p className="text-[17px] sm:text-[20px] 2xl:text-[26px] font-bold text-[#24c9f7]">
              Sahne Açılıyor · {ambienceMeta ? ambienceMeta.label : 'Hazırlan'}
            </p>
            <div className="font-display font-extrabold text-[96px] sm:text-[128px] 2xl:text-[168px] leading-none text-[#ffd426] my-4 tabular-nums">
              {countdown}
            </div>
            <p className="text-[15px] 2xl:text-[20px] text-white/70 max-w-md mx-auto">
              Günlük hayatta nasıl konuşuyorsan öyle başla
            </p>
          </div>
        ) : (
          <>
            {/* Scene Tempo Progress Bar */}
            <div className="w-full max-w-3xl 2xl:max-w-4xl bg-white/[0.08] rounded-2xl px-4 sm:px-5 py-3">
              <div className="flex items-center justify-between gap-3 text-[13px] 2xl:text-[17px] font-bold mb-2">
                <span className="inline-flex items-center gap-1.5 text-[#ffd426]">
                  <Timer className="w-4 h-4 2xl:w-5 2xl:h-5 shrink-0" />
                  <span>
                    {flowMode === 'manual' ? 'Kendi Hızında Akış' : 'Otomatik Akış'}
                  </span>
                </span>
                <span className="text-white/80 tabular-nums whitespace-nowrap">
                  {phase === 'PAUSED'
                    ? 'Duraklatıldı'
                    : flowMode === 'manual'
                      ? 'Süresiz'
                      : `${remainingSec} sn`}
                </span>
              </div>
              <div className="w-full h-2 2xl:h-3 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#24c9f7] to-[#ffd426] transition-[width] duration-150 ease-linear"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Mode Content */}
            {mode === 'senaryo' && scenario && (
              <>
                <div className="w-full max-w-4xl 2xl:max-w-5xl bg-[#160d3b]/85 border border-white/[0.14] rounded-3xl px-5 sm:px-9 2xl:px-12 py-6 2xl:py-9 text-center shadow-2xl">
                  <div className="text-[13px] 2xl:text-[18px] font-extrabold text-[#24c9f7] tracking-wide mb-2.5">
                    {scenario.role}
                  </div>
                  <p className="font-display font-bold text-[22px] sm:text-[30px] 2xl:text-[42px] leading-snug text-white text-balance">
                    {scenario.text}
                  </p>
                </div>

                <div className="w-full max-w-4xl 2xl:max-w-5xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3 2xl:gap-4">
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
                        className={`min-h-[62px] 2xl:min-h-[82px] px-3.5 py-3.5 rounded-2xl text-[15px] sm:text-[17px] 2xl:text-[22px] font-extrabold text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white ${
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

            {mode === 'kopru' && (
              <>
                <p className="text-[15.5px] sm:text-[18px] 2xl:text-[24px] font-bold text-[#ffd426] text-center">
                  Yanan ifadeyi önceki cümlene bağla ve akıcı konuş
                </p>
                <div className="w-full max-w-4xl 2xl:max-w-5xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 2xl:gap-4">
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
                        className={`min-h-[76px] 2xl:min-h-[104px] px-3.5 py-4 rounded-2xl text-[16px] sm:text-[19px] 2xl:text-[25px] font-extrabold text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white ${
                          isActive
                            ? `${CARD_COLOR_CLASSES[color]} scale-[1.05] shadow-xl ring-2 ring-white`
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
                  className="w-full max-w-4xl 2xl:max-w-5xl bg-[#160d3b]/85 border border-white/[0.14] rounded-3xl px-5 sm:px-10 2xl:px-14 py-7 sm:py-9 2xl:py-12 text-center shadow-2xl animate-stage-pop"
                >
                  <div className="text-[13px] 2xl:text-[18px] font-extrabold text-[#24c9f7] tracking-wide mb-2.5">
                    {scenario.role}
                  </div>
                  <p className="font-display font-bold text-[22px] sm:text-[31px] 2xl:text-[42px] leading-snug text-white text-balance mb-6">
                    {scenario.text}
                  </p>
                  {emotion && (
                    <>
                      <div className="text-[12px] 2xl:text-[15px] font-bold uppercase tracking-wider text-white/50 mb-2">
                        {EMOTION_CATEGORY_LABELS[emotion.category]}
                      </div>
                      <div className="inline-flex items-center justify-center bg-[#ff8f24] text-[#241000] px-6 py-3 2xl:px-8 2xl:py-4 rounded-2xl text-[18px] sm:text-[22px] 2xl:text-[30px] font-extrabold shadow-lg">
                        {emotion.label}
                      </div>
                      <p className="mt-4 text-[15px] 2xl:text-[21px] text-white/80 font-semibold max-w-2xl mx-auto">
                        İpucu: {emotion.hint}
                      </p>
                    </>
                  )}
                </div>
              );
            })()}
          </>
        )}
      </main>

      {/* Bottom Stage Controls */}
      {phase !== 'COUNTDOWN' && (
        <footer className="w-full max-w-3xl mx-auto mt-6 2xl:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 2xl:gap-4">
          <button
            type="button"
            onClick={onPrevStep}
            disabled={stepIndex === 0}
            className="min-h-[52px] 2xl:min-h-[66px] px-5 2xl:px-7 rounded-2xl bg-white/[0.1] hover:bg-white/[0.16] disabled:opacity-35 disabled:cursor-not-allowed text-white text-[15.5px] 2xl:text-[20px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            <ChevronLeft className="w-5 h-5 2xl:w-6 2xl:h-6" />
            <span>Önceki</span>
          </button>

          <button
            type="button"
            onClick={onPauseToggle}
            className="min-h-[52px] 2xl:min-h-[66px] px-5 2xl:px-7 rounded-2xl bg-white/[0.12] hover:bg-white/[0.18] text-white text-[15.5px] 2xl:text-[20px] font-bold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            {phase === 'PAUSED' ? (
              <>
                <Play className="w-4 h-4 2xl:w-5 2xl:h-5" fill="currentColor" />
                <span>Devam Et</span>
              </>
            ) : (
              <>
                <Pause className="w-4 h-4 2xl:w-5 2xl:h-5" fill="currentColor" />
                <span>Duraklat</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onNextStep}
            className="min-h-[52px] 2xl:min-h-[66px] flex-1 sm:flex-initial sm:min-w-[210px] 2xl:min-w-[270px] px-6 2xl:px-8 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] text-[16px] 2xl:text-[21px] font-extrabold inline-flex items-center justify-center gap-1.5 shadow-lg transition-transform duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            <span>{isLastStep ? 'Turu Tamamla' : 'Sonraki Kart'}</span>
            <ChevronRight className="w-5 h-5 2xl:w-6 2xl:h-6" />
          </button>
        </footer>
      )}
    </div>
  );
}
