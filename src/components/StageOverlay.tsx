import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Mic,
  Pause,
  Play,
  RefreshCw,
  Shuffle,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CARD_COLORS, CARD_COLOR_CLASSES } from '../data/gameData';
import type {
  FlowMode,
  GameMode,
  GenreItem,
  PlayerCount,
  ScenarioItem,
  StagePhase,
  StageStep,
} from '../types/game';

interface StageOverlayProps {
  phase: StagePhase;
  mode: GameMode;
  playerCount: PlayerCount;
  flowMode: FlowMode;
  steps: StageStep[];
  scenario: ScenarioItem | null;
  assignedRoles: string[];
  playerEmotions: string[];
  genreRound: number;
  activeGenre: GenreItem | null;
  peekOpen: boolean;
  onTogglePeek: () => void;
  onRerollEmotion: (playerIdx: number) => void;
  briefingElapsedMs: number;
  briefingDurationMs: number;
  stepIndex: number;
  stepElapsedMs: number;
  stepDurationMs: number;
  isRecordingLive: boolean;
  micLevel: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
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
  steps,
  scenario,
  assignedRoles,
  playerEmotions,
  genreRound,
  activeGenre,
  peekOpen,
  onTogglePeek,
  onRerollEmotion,
  briefingElapsedMs,
  briefingDurationMs,
  stepIndex,
  stepElapsedMs,
  stepDurationMs,
  isRecordingLive,
  micLevel,
  soundEnabled,
  onToggleSound,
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

  const total = steps.length;
  const playerIdx = playerCount > 1 ? stepIndex % playerCount : 0;
  const activeRoleLabel = assignedRoles[playerIdx] ?? '';
  const activeEmotionLabel = playerEmotions[playerIdx] ?? '';

  const scenarioText =
    scenario && playerCount === 1 && scenario.soloText
      ? scenario.soloText
      : scenario?.text ?? '';

  const currentStep = steps[stepIndex];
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

  const mainTextClass =
    mode === 'abc'
      ? 'text-[76px] sm:text-[108px] 2xl:text-[140px] leading-none'
      : mode === 'yarim'
        ? 'text-[26px] sm:text-[38px] 2xl:text-[50px] leading-snug'
        : 'text-[34px] sm:text-[54px] 2xl:text-[74px] leading-tight';

  // In Round 2 (Janra), let the Genre be the ONLY acting direction so nothing conflicts!
  // In Round 1:
  //  - 'terskose' shows its sabotage twist (held steady across 2 turns)
  //  - 'sahne' / 'abc' / 'yarim' show the active player's LOCKED character emotion!
  const isGenreRound = genreRound > 0 && activeGenre !== null;
  const displaySub = isGenreRound
    ? `${activeGenre.icon} ${activeGenre.label}`
    : mode === 'terskose'
      ? currentStep?.sub ?? ''
      : activeEmotionLabel;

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
      {/* Top Bar */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          {(phase === 'PLAYING' || phase === 'PAUSED') && (
            <>
              <span className="text-[15px] 2xl:text-[20px] font-extrabold text-white/75 tabular-nums shrink-0">
                {stepIndex + 1} / {total}
              </span>

              <button
                type="button"
                onClick={onTogglePeek}
                aria-expanded={peekOpen}
                className={`min-h-[38px] 2xl:min-h-[46px] px-3 rounded-xl border text-[13px] 2xl:text-[16px] font-bold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] whitespace-nowrap ${
                  peekOpen
                    ? 'bg-[#24c9f7]/25 border-[#24c9f7] text-white'
                    : 'bg-white/[0.08] border-transparent text-white/75 hover:text-white hover:bg-white/[0.15]'
                }`}
              >
                <Eye className="w-4 h-4 shrink-0" />
                <span>Durum</span>
              </button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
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

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Sesleri kapat' : 'Sesleri aç'}
            className="w-11 h-11 2xl:w-14 2xl:h-14 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/85 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-[#24c9f7]" />
            ) : (
              <VolumeX className="w-5 h-5 text-white/40" />
            )}
          </button>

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

      {/* Collapsible Durum Peek Overlay */}
      {peekOpen && (phase === 'PLAYING' || phase === 'PAUSED') && scenario && (
        <div
          className="fixed inset-0 z-[55] bg-[#0c0622]/75 backdrop-blur-sm flex items-start justify-center p-4 pt-20"
          onClick={onTogglePeek}
          role="dialog"
          aria-modal="true"
          aria-label="Durum özeti"
        >
          <div
            className="w-full max-w-lg 2xl:max-w-xl bg-[#261959] border border-white/[0.15] rounded-3xl p-6 shadow-2xl animate-modal-reveal text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-[14px] 2xl:text-[17px] font-extrabold text-[#ffd426] mb-2">
              {scenario.title}
            </div>
            <p className="text-[17px] 2xl:text-[21px] font-semibold text-white leading-snug">
              {scenarioText}
            </p>
            {assignedRoles.length > 0 && (
              <div className="mt-4 pt-4 border-t border-white/[0.1] flex flex-wrap items-center justify-center gap-2">
                {assignedRoles.map((role, idx) => (
                  <div
                    key={`${role}-${idx}`}
                    className="bg-[#160d38] rounded-xl px-3.5 py-2 text-[13.5px] 2xl:text-[16px]"
                  >
                    <span className="font-bold text-[#fff3c4]">
                      {playerCount > 1 ? `${idx + 1}. ` : ''}
                      {role}
                    </span>
                    {!isGenreRound && mode !== 'terskose' && playerEmotions[idx] && (
                      <div className="text-[12px] text-white/65 mt-0.5">
                        {playerEmotions[idx]}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            {isGenreRound && activeGenre && (
              <div className="mt-4 pt-3 border-t border-white/[0.1] text-[14px] 2xl:text-[17px] text-[#ffd426] font-bold">
                {activeGenre.icon} {activeGenre.label} —{' '}
                <span className="text-white/80 font-medium">{activeGenre.hint}</span>
              </div>
            )}
            <button
              type="button"
              onClick={onTogglePeek}
              className="mt-5 w-full min-h-[46px] rounded-xl bg-white/[0.12] hover:bg-white/[0.2] text-white font-bold text-[15px] transition-colors"
            >
              Kapat
            </button>
          </div>
        </div>
      )}

      {/* Center Stage */}
      <main className="flex-1 w-full max-w-4xl mx-auto flex flex-col items-center justify-center gap-5 2xl:gap-7 py-6">
        {/* 1. BRIEFING: Show each player's LOCKED role + emotion so they can truly get into character */}
        {phase === 'BRIEFING' && scenario && (
          <div className="w-full max-w-2xl 2xl:max-w-3xl flex flex-col items-center gap-6 animate-stage-pop text-center">
            <div className="w-full bg-white/[0.06] border border-white/[0.12] rounded-3xl px-6 sm:px-9 2xl:px-12 py-7 sm:py-9 2xl:py-12">
              <div className="text-[14px] 2xl:text-[18px] font-extrabold text-[#ffd426] mb-3">
                {scenario.title}
              </div>
              <p className="font-display font-bold text-[22px] sm:text-[30px] 2xl:text-[38px] leading-snug text-white text-balance">
                {scenarioText}
              </p>

              {assignedRoles.length > 0 && (
                <div className="mt-6 pt-5 border-t border-white/[0.1] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {assignedRoles.map((role, idx) => (
                    <div
                      key={`${role}-${idx}`}
                      className="bg-[#160d38] border border-white/[0.1] rounded-2xl px-4 py-3 text-center"
                    >
                      <div className="text-[15.5px] 2xl:text-[20px] font-extrabold text-[#fff3c4]">
                        {playerCount > 1 ? `${idx + 1}. ` : ''}
                        {role}
                      </div>
                      {mode !== 'terskose' && playerEmotions[idx] && (
                        <div className="text-[13.5px] 2xl:text-[16px] font-semibold text-white/75 mt-1">
                          ({playerEmotions[idx]})
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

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

        {/* 2. GENRE BRIEFING */}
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

        {/* 3. ACTIVE PLAYING: Consistent character emotion (or pure Genre in Round 2!) */}
        {(phase === 'PLAYING' || phase === 'PAUSED') && currentStep && (
          <div className="w-full max-w-2xl 2xl:max-w-4xl flex flex-col items-center gap-5 2xl:gap-7 text-center">
            {activeRoleLabel && (
              <div className="font-display font-extrabold text-[22px] sm:text-[28px] 2xl:text-[38px] text-white/95 tracking-tight">
                Sıra: <span className="text-[#ffd426]">{activeRoleLabel}</span>
              </div>
            )}

            {/* Main Focal Card */}
            <div
              key={`card-${genreRound}-${stepIndex}`}
              className={`w-full min-h-[190px] sm:min-h-[240px] 2xl:min-h-[320px] rounded-[2rem] px-8 sm:px-12 py-10 flex flex-col items-center justify-center gap-3 shadow-[0_24px_60px_rgba(0,0,0,0.4)] animate-stage-pop ${
                phase === 'PAUSED'
                  ? 'bg-white/[0.1] text-white/50'
                  : CARD_COLOR_CLASSES[currentColor]
              }`}
            >
              {currentStep.tag && phase === 'PLAYING' && (
                <span className="text-[13px] sm:text-[15px] 2xl:text-[18px] font-extrabold uppercase tracking-widest opacity-65">
                  {currentStep.tag}
                </span>
              )}
              <span className={`font-display font-extrabold tracking-tight text-balance ${mainTextClass}`}>
                {phase === 'PAUSED' ? 'Duraklatıldı' : currentStep.main}
              </span>
            </div>

            {/* Locked Character Emotion OR Genre OR Twist + optional manual reroll */}
            {phase === 'PLAYING' && displaySub && (
              <div className="inline-flex items-center justify-center gap-2.5">
                <span
                  className={`font-display font-bold text-[22px] sm:text-[32px] 2xl:text-[42px] leading-snug ${
                    isGenreRound ? 'text-[#ffd426]' : 'text-white/95'
                  }`}
                >
                  {isGenreRound ? displaySub : `(${displaySub})`}
                </span>
                {!isGenreRound && mode !== 'terskose' && (
                  <button
                    type="button"
                    onClick={() => onRerollEmotion(playerIdx)}
                    aria-label="Duyguyu değiştir"
                    title="Duyguyu değiştir"
                    className="w-9 h-9 2xl:w-11 2xl:h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.18] text-white/60 hover:text-white flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
                  >
                    <RefreshCw className="w-4 h-4 2xl:w-5 2xl:h-5" />
                  </button>
                )}
              </div>
            )}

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

            <div className="flex items-center justify-center gap-2 pt-1" role="tablist" aria-label="Kartlar">
              {steps.map((_, i) => {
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

      {/* Bottom Controls */}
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
                ? genreRound === 0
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
