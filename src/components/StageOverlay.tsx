import {
  Check,
  ChevronLeft,
  ChevronRight,
  Mic,
  Pause,
  Play,
  Shuffle,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AMBIENCE_META,
  CARD_COLORS,
  CARD_COLOR_CLASSES,
} from '../data/gameData';
import type {
  AmbienceType,
  EmotionItem,
  FlowMode,
  GameMode,
  GenreItem,
  PlayerCount,
  ScenarioItem,
  StagePhase,
} from '../types/game';

interface StageOverlayProps {
  phase: StagePhase;
  mode: GameMode;
  playerCount: PlayerCount;
  flowMode: FlowMode;
  items: (string | EmotionItem)[];
  scenario: ScenarioItem | null;
  activeAmbience: AmbienceType | null;
  assignedRoles: string[];
  secretTasks: string[];
  genreRound: number;
  activeGenre: GenreItem | null;
  briefingElapsedMs: number;
  briefingDurationMs: number;
  stepIndex: number;
  stepElapsedMs: number;
  stepDurationMs: number;
  isRecordingLive: boolean;
  micLevel: number;
  ambienceEnabled: boolean;
  onToggleAmbience: () => void;
  onConfirmBriefing: () => void;
  onShuffleGenre: () => void;
  onStartGenreReplay: () => void;
  onPauseToggle: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onJumpToStep: (idx: number) => void;
  onFinishEarly: () => void;
}

export function StageOverlay({
  phase,
  mode,
  playerCount,
  flowMode,
  items,
  scenario,
  activeAmbience,
  assignedRoles,
  secretTasks,
  genreRound,
  activeGenre,
  briefingElapsedMs,
  briefingDurationMs,
  stepIndex,
  stepElapsedMs,
  stepDurationMs,
  isRecordingLive,
  micLevel,
  ambienceEnabled,
  onToggleAmbience,
  onConfirmBriefing,
  onShuffleGenre,
  onStartGenreReplay,
  onPauseToggle,
  onPrevStep,
  onNextStep,
  onJumpToStep,
  onFinishEarly,
}: StageOverlayProps) {
  if (phase === 'SETUP' || phase === 'SUMMARY') return null;

  const total = items.length;
  const playerIdx = playerCount > 1 ? stepIndex % playerCount : 0;
  const activeRoleLabel = assignedRoles[playerIdx] ?? '';
  const activeSecretTask = secretTasks[playerIdx] ?? '';

  const scenarioText =
    scenario && playerCount === 1 && scenario.soloText
      ? scenario.soloText
      : scenario?.text ?? '';

  const currentItem = items[stepIndex];
  const currentWord =
    typeof currentItem === 'string'
      ? currentItem
      : currentItem?.label ?? '';
  const currentColor = CARD_COLORS[stepIndex % CARD_COLORS.length];

  const progressPct = Math.min(
    100,
    (stepElapsedMs / Math.max(1, stepDurationMs)) * 100
  );
  const briefingPct = Math.min(
    100,
    (briefingElapsedMs / Math.max(1, briefingDurationMs)) * 100
  );
  const remainingSec = Math.max(
    0,
    Math.ceil((stepDurationMs - stepElapsedMs) / 1000)
  );
  const isLastStep = stepIndex >= total - 1;
  const ambienceMeta = activeAmbience ? AMBIENCE_META[activeAmbience] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto px-5 sm:px-8 2xl:px-14 py-5 sm:py-7 pt-safe pb-safe"
      style={{
        background:
          'radial-gradient(ellipse 80% 50% at 50% 0%, #3d249e 0%, #160d35 72%, #100926 100%)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Sahne"
    >
      {/* Ultra-minimal Top Bar */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {(phase === 'PLAYING' || phase === 'PAUSED') && (
            <span className="text-[15px] 2xl:text-[20px] font-extrabold text-white/75 tabular-nums">
              {stepIndex + 1} / {total}
            </span>
          )}
          {mode === 'janra' && activeGenre && genreRound > 0 && (phase === 'PLAYING' || phase === 'PAUSED') && (
            <span className="inline-flex items-center gap-1.5 bg-[#ff8f24]/25 border border-[#ff8f24]/50 text-[#ffd426] px-3 py-1 rounded-full text-[13px] 2xl:text-[17px] font-extrabold whitespace-nowrap">
              <span aria-hidden="true">{activeGenre.icon}</span>
              <span>{activeGenre.label}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isRecordingLive && (
            <div className="flex items-center gap-1.5 bg-black/30 px-2.5 py-1.5 rounded-xl">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5475] animate-rec-pulse shrink-0" />
              <Mic className="w-3.5 h-3.5 text-[#ff5475] shrink-0" />
              <div className="w-10 h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#18d470] transition-[width] duration-75"
                  style={{ width: `${micLevel}%` }}
                />
              </div>
            </div>
          )}

          {ambienceMeta && (
            <button
              type="button"
              onClick={onToggleAmbience}
              aria-label={ambienceEnabled ? 'Sesi kapat' : 'Sesi aç'}
              className="w-11 h-11 2xl:w-14 2xl:h-14 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/85 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
            >
              {ambienceEnabled ? (
                <Volume2 className="w-5 h-5 text-[#24c9f7]" />
              ) : (
                <VolumeX className="w-5 h-5 text-white/40" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onFinishEarly}
            aria-label="Bitir"
            className="w-11 h-11 2xl:w-14 2xl:h-14 rounded-xl bg-white/[0.08] hover:bg-[#ff5475]/30 text-white/85 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Center Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto flex flex-col items-center justify-center gap-6 2xl:gap-8 py-6">
        {/* 1. BRIEFING: Clean read-first card */}
        {phase === 'BRIEFING' && (
          <div className="w-full max-w-2xl 2xl:max-w-3xl flex flex-col items-center gap-6 animate-stage-pop text-center">
            {scenario && (
              <div className="w-full bg-white/[0.06] border border-white/[0.12] rounded-3xl px-6 sm:px-9 2xl:px-12 py-7 sm:py-9 2xl:py-12">
                <div className="text-[14px] 2xl:text-[18px] font-extrabold text-[#ffd426] mb-3">
                  {scenario.role}
                </div>
                <p className="font-display font-bold text-[22px] sm:text-[30px] 2xl:text-[38px] leading-snug text-white text-balance">
                  {scenarioText}
                </p>

                {assignedRoles.length > 0 && mode !== 'kopru' && (
                  <div className="mt-6 pt-5 border-t border-white/[0.1] flex flex-wrap items-center justify-center gap-2">
                    {assignedRoles.map((role, idx) => (
                      <div
                        key={`${role}-${idx}`}
                        className="bg-[#160d38] border border-white/[0.1] rounded-xl px-3.5 py-2 text-[14px] 2xl:text-[18px] font-bold text-[#fff3c4]"
                      >
                        {playerCount > 1 ? `${idx + 1}. ` : ''}
                        {role}
                      </div>
                    ))}
                  </div>
                )}

                {ambienceMeta && (
                  <div className="mt-4 text-[12.5px] 2xl:text-[15px] text-white/50">
                    {ambienceMeta.icon} {ambienceMeta.shortLabel}
                  </div>
                )}
              </div>
            )}

            {mode === 'kopru' && !scenario && (
              <div className="font-display font-bold text-[26px] text-white">
                Hazırsan başlayalım
              </div>
            )}

            {flowMode === 'auto' && (
              <div className="w-full max-w-xs h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#24c9f7] transition-[width] duration-150 ease-linear"
                  style={{ width: `${briefingPct}%` }}
                />
              </div>
            )}

            <button
              type="button"
              onClick={onConfirmBriefing}
              className="min-h-[60px] 2xl:min-h-[76px] min-w-[220px] 2xl:min-w-[300px] px-9 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-display text-[21px] 2xl:text-[27px] font-extrabold inline-flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
            >
              <Check className="w-6 h-6" strokeWidth={3} />
              <span>Anladım</span>
            </button>
          </div>
        )}

        {/* 2. GENRE BRIEFING: Punchy, clean */}
        {phase === 'GENRE_BRIEFING' && activeGenre && (
          <div className="w-full max-w-2xl 2xl:max-w-3xl flex flex-col items-center gap-6 animate-stage-pop text-center">
            <div className="w-full bg-white/[0.06] border border-white/[0.12] rounded-3xl px-7 sm:px-10 py-10 sm:py-12">
              <div className="text-[56px] 2xl:text-[78px] leading-none mb-3" aria-hidden="true">
                {activeGenre.icon}
              </div>
              <h2 className="font-display font-extrabold text-[36px] sm:text-[50px] 2xl:text-[66px] text-[#ffd426] tracking-tight leading-tight">
                {activeGenre.label}
              </h2>
              <p className="mt-4 text-[16px] sm:text-[19px] 2xl:text-[24px] font-medium text-white/75 leading-relaxed max-w-lg mx-auto">
                {activeGenre.hint}
              </p>
            </div>

            <div className="flex items-center gap-3 w-full max-w-md justify-center">
              <button
                type="button"
                onClick={onShuffleGenre}
                className="min-h-[58px] 2xl:min-h-[72px] px-6 rounded-2xl bg-white/[0.1] hover:bg-white/[0.18] text-white text-[16px] 2xl:text-[20px] font-bold inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
              >
                <Shuffle className="w-5 h-5" />
                <span>Başka</span>
              </button>
              <button
                type="button"
                onClick={onStartGenreReplay}
                className="flex-1 min-h-[58px] 2xl:min-h-[72px] px-8 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-display text-[21px] 2xl:text-[26px] font-extrabold inline-flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                <Play className="w-5 h-5" fill="currentColor" />
                <span>Başla</span>
              </button>
            </div>
          </div>
        )}

        {/* 3. ACTIVE PLAYING STAGE: ZERO NOISE — Character Name + ONE BIG WORD */}
        {(phase === 'PLAYING' || phase === 'PAUSED') && (
          <div className="w-full max-w-2xl 2xl:max-w-4xl flex flex-col items-center gap-6 2xl:gap-8 text-center">
            {/* Character turn label ONLY */}
            {activeRoleLabel && mode !== 'kopru' && (
              <div className="font-display font-extrabold text-[22px] sm:text-[28px] 2xl:text-[38px] text-white/90 tracking-tight">
                Sıra: <span className="text-[#ffd426]">{activeRoleLabel}</span>
              </div>
            )}

            {/* ONE BIG TABOO-STYLE FOCAL CARD */}
            <div
              key={`card-${genreRound}-${stepIndex}`}
              className={`w-full min-h-[190px] sm:min-h-[240px] 2xl:min-h-[320px] rounded-[2rem] px-8 sm:px-12 py-10 flex flex-col items-center justify-center shadow-[0_24px_60px_rgba(0,0,0,0.4)] animate-stage-pop ${
                phase === 'PAUSED'
                  ? 'bg-white/[0.1] text-white/50'
                  : CARD_COLOR_CLASSES[currentColor]
              }`}
            >
              <span className="font-display font-extrabold text-[34px] sm:text-[52px] 2xl:text-[72px] leading-tight tracking-tight text-balance">
                {phase === 'PAUSED' ? 'Duraklatıldı' : currentWord}
              </span>
            </div>

            {/* Optional single short task line strictly in 'rol' mode */}
            {mode === 'rol' && activeSecretTask && phase === 'PLAYING' && (
              <div className="text-[14px] 2xl:text-[18px] font-semibold text-white/75 max-w-md">
                {activeSecretTask}
              </div>
            )}

            {/* Minimal Auto Timer Line */}
            {flowMode === 'auto' && phase === 'PLAYING' && (
              <div className="w-full max-w-sm flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-white/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#ffd426] transition-[width] duration-150 ease-linear"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className="text-[13px] font-bold text-white/60 tabular-nums w-8 text-right">
                  {remainingSec}
                </span>
              </div>
            )}

            {/* Clean Progress Dots */}
            <div className="flex items-center justify-center gap-2 pt-1" role="tablist" aria-label="Kartlar">
              {items.map((_, i) => {
                const isActive = i === stepIndex;
                const isDone = i < stepIndex;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onJumpToStep(i)}
                    aria-label={`Kart ${i + 1}`}
                    className={`rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426] ${
                      isActive
                        ? 'w-7 h-2.5 bg-[#ffd426]'
                        : isDone
                          ? 'w-2.5 h-2.5 bg-[#18d470]/75'
                          : 'w-2.5 h-2.5 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Minimal Bottom Controls */}
      {(phase === 'PLAYING' || phase === 'PAUSED') && (
        <footer className="w-full max-w-md mx-auto flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onPrevStep}
            disabled={stepIndex === 0}
            aria-label="Önceki"
            className="w-14 h-14 2xl:w-16 2xl:h-16 rounded-2xl bg-white/[0.1] hover:bg-white/[0.18] disabled:opacity-25 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={onPauseToggle}
            aria-label={phase === 'PAUSED' ? 'Devam et' : 'Duraklat'}
            className="w-14 h-14 2xl:w-16 2xl:h-16 rounded-2xl bg-white/[0.1] hover:bg-white/[0.18] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            {phase === 'PAUSED' ? (
              <Play className="w-5 h-5" fill="currentColor" />
            ) : (
              <Pause className="w-5 h-5" fill="currentColor" />
            )}
          </button>

          <button
            type="button"
            onClick={onNextStep}
            className="flex-1 h-14 2xl:h-16 px-6 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-display text-[19px] 2xl:text-[23px] font-extrabold inline-flex items-center justify-center gap-1.5 shadow-lg transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            <span>
              {isLastStep
                ? mode === 'janra' && genreRound === 0
                  ? 'Janra!'
                  : 'Bitti'
                : 'Sonraki'}
            </span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </footer>
      )}
    </div>
  );
}
