import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Eye,
  EyeOff,
  Mic,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Shuffle,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PLAYER_THEMES } from '../data/gameData';
import type {
  FlowMode,
  GameMode,
  GenreItem,
  PlayerCount,
  RadioStationItem,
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
  playerQuirks: string[];
  radioTopic: string;
  radioStartWord: string;
  radioStations: RadioStationItem[];
  genreRound: number;
  activeGenre: GenreItem | null;
  peekOpen: boolean;
  onTogglePeek: () => void;
  secretPeekOpen: boolean;
  onToggleSecretPeek: () => void;
  onRerollEmotion: (playerIdx: number) => void;
  onRerollQuirk: (playerIdx: number) => void;
  onRerollStation: (stationIdx: number) => void;
  onRerollRadioTopic: () => void;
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
  playerQuirks,
  radioTopic,
  radioStartWord,
  radioStations,
  genreRound,
  activeGenre,
  peekOpen,
  onTogglePeek,
  secretPeekOpen,
  onToggleSecretPeek,
  onRerollEmotion,
  onRerollQuirk,
  onRerollStation,
  onRerollRadioTopic,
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
  const [revealedQuirkIdx, setRevealedQuirkIdx] = useState<number | null>(null);
  const [seenQuirks, setSeenQuirks] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (phase === 'BRIEFING') {
      setRevealedQuirkIdx(null);
      setSeenQuirks(new Set());
    }
  }, [phase, scenario?.title, radioTopic]);

  if (phase === 'SETUP' || phase === 'SUMMARY') return null;

  const total = steps.length;
  const currentStep = steps[stepIndex];

  const playerIdx: 0 | 1 | 2 | 3 =
    mode === 'radyo'
      ? (currentStep?.speakerIdx ?? 0)
      : ((playerCount > 1 ? stepIndex % playerCount : 0) as 0 | 1 | 2 | 3);

  const activeTheme = PLAYER_THEMES[playerIdx];
  const activeRoleLabel = assignedRoles[playerIdx] ?? '';
  const activeEmotionLabel = playerEmotions[playerIdx] ?? '';
  const activeQuirkLabel = playerQuirks[playerIdx] ?? '';
  const activeStation = radioStations[playerIdx];

  const scenarioText =
    scenario && playerCount === 1 && scenario.soloText
      ? scenario.soloText
      : scenario?.text ?? '';

  const isGenreRound = mode === 'sahne' && genreRound > 0 && activeGenre !== null;
  const isPlayingOrPaused = phase === 'PLAYING' || phase === 'PAUSED';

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

  const spotlightColor = isPlayingOrPaused
    ? activeTheme.spotlight
    : 'rgba(245, 183, 39, 0.15)';

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto px-5 sm:px-8 2xl:px-14 py-5 sm:py-7 pt-safe pb-safe transition-[background] duration-300"
      style={{
        background: `radial-gradient(ellipse 85% 52% at 50% -4%, ${spotlightColor} 0%, #121722 66%, #0b0e14 100%)`,
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Sahne"
    >
      {/* Top Bar */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          {isPlayingOrPaused && (
            <>
              <span className="text-[15px] 2xl:text-[20px] font-extrabold text-white/75 tabular-nums shrink-0 mr-1">
                {stepIndex + 1} / {total}
              </span>

              <button
                type="button"
                onClick={onTogglePeek}
                aria-expanded={peekOpen}
                className={`min-h-[38px] 2xl:min-h-[46px] px-3 rounded-xl border text-[13px] 2xl:text-[16px] font-bold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727] whitespace-nowrap ${
                  peekOpen
                    ? 'bg-[#29c5f6]/20 border-[#29c5f6] text-white'
                    : 'bg-white/[0.07] border-white/[0.06] text-white/80 hover:text-white hover:bg-white/[0.14]'
                }`}
              >
                <Eye className="w-4 h-4 shrink-0" />
                <span>{mode === 'radyo' ? 'Yayın' : 'Durum'}</span>
              </button>

              {mode === 'gizli' && playerCount > 1 && (
                <button
                  type="button"
                  onClick={onToggleSecretPeek}
                  aria-expanded={secretPeekOpen}
                  className={`min-h-[38px] 2xl:min-h-[46px] px-3 rounded-xl border text-[13px] 2xl:text-[16px] font-bold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727] whitespace-nowrap ${
                    secretPeekOpen
                      ? `${activeTheme.badgeBg} ${activeTheme.badgeText} border-transparent`
                      : 'bg-white/[0.07] border-white/[0.06] text-white/80 hover:text-white hover:bg-white/[0.14]'
                  }`}
                >
                  <EyeOff className="w-4 h-4 shrink-0" />
                  <span>Derdim</span>
                </button>
              )}
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isRecordingLive && (
            <div className="flex items-center gap-1.5 bg-black/35 px-2.5 py-1.5 rounded-xl border border-white/[0.06]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5475] animate-rec-pulse shrink-0" />
              <Mic className="w-3.5 h-3.5 text-[#ff5475] shrink-0" />
              <div className="w-10 h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#24d182] transition-[width] duration-75"
                  style={{ width: `${micLevel}%` }}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Sesleri kapat' : 'Sesleri aç'}
            className="w-11 h-11 2xl:w-14 2xl:h-14 rounded-xl bg-white/[0.07] hover:bg-white/[0.15] text-white/85 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727]"
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-[#29c5f6]" />
            ) : (
              <VolumeX className="w-5 h-5 text-white/40" />
            )}
          </button>

          <button
            type="button"
            onClick={onFinishEarly}
            aria-label="Bitir"
            className="w-11 h-11 2xl:w-14 2xl:h-14 rounded-xl bg-white/[0.07] hover:bg-[#ff5475]/30 text-white/85 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Collapsible Durum / Yayın Peek Overlay */}
      {peekOpen && isPlayingOrPaused && (
        <div
          className="fixed inset-0 z-[55] bg-black/75 backdrop-blur-sm flex items-start justify-center p-4 pt-20"
          onClick={onTogglePeek}
          role="dialog"
          aria-modal="true"
          aria-label="Durum özeti"
        >
          <div
            className="w-full max-w-lg 2xl:max-w-xl bg-[#161c28] border border-white/[0.12] rounded-3xl p-6 shadow-2xl animate-modal-reveal text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {mode === 'radyo' ? (
              <>
                <div className="text-[13px] font-extrabold uppercase tracking-wider text-[#f5b727] mb-1.5">
                  📻 Yayın Konusu
                </div>
                <p className="text-[18px] 2xl:text-[22px] font-bold text-white leading-snug">
                  {radioTopic}
                </p>
                <div className="mt-2 text-[13.5px] text-white/70">
                  Açılış Kelimesi: <strong className="text-[#29c5f6]">{radioStartWord}</strong>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                  {radioStations.map((st, idx) => {
                    const theme = PLAYER_THEMES[idx as 0 | 1 | 2 | 3];
                    return (
                      <div
                        key={`${st.id}-${idx}`}
                        className={`bg-[#0e121a] border ${theme.borderTint} rounded-2xl px-3.5 py-2.5`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md ${theme.badgeBg} ${theme.badgeText}`}
                          >
                            {playerCount > 1 ? `${idx + 1}. OYUNCU` : `KANAL ${idx + 1}`}
                          </span>
                        </div>
                        <div className="text-[14px] font-bold text-white mt-1">
                          {st.icon} {st.title}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              scenario && (
                <>
                  <div className="text-[14px] 2xl:text-[17px] font-extrabold text-[#f5b727] mb-2">
                    {scenario.title}
                  </div>
                  <p className="text-[17px] 2xl:text-[21px] font-semibold text-white leading-snug">
                    {scenarioText}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                    {assignedRoles.map((role, idx) => {
                      const theme = PLAYER_THEMES[idx as 0 | 1 | 2 | 3];
                      const roleSub =
                        isGenreRound && activeGenre
                          ? activeGenre.roleCues[idx]
                          : mode === 'sahne'
                            ? playerEmotions[idx]
                            : '';
                      return (
                        <div
                          key={`${role}-${idx}`}
                          className={`bg-[#0e121a] border ${theme.borderTint} rounded-2xl px-3.5 py-2.5`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md ${theme.badgeBg} ${theme.badgeText}`}
                            >
                              {playerCount > 1 ? `${idx + 1}. OYUNCU` : 'ROLÜN'}
                            </span>
                            <span className="text-[14px] 2xl:text-[16px] font-bold text-white truncate">
                              {role}
                            </span>
                          </div>
                          {roleSub && (
                            <div className="text-[12px] text-white/70 mt-1.5 leading-snug">
                              {roleSub}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )
            )}

            <button
              type="button"
              onClick={onTogglePeek}
              className="mt-5 w-full min-h-[46px] rounded-xl bg-white/[0.1] hover:bg-white/[0.18] text-white font-bold text-[15px] transition-colors"
            >
              Kapat
            </button>
          </div>
        </div>
      )}

      {/* Private Secret Quirk Peek Overlay during Gizli Dert mode */}
      {secretPeekOpen && isPlayingOrPaused && mode === 'gizli' && (
        <div
          className="fixed inset-0 z-[56] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onToggleSecretPeek}
          role="dialog"
          aria-modal="true"
          aria-label="Gizli derdin"
        >
          <div
            className={`w-full max-w-md bg-[#161c28] border-2 ${activeTheme.borderTint} rounded-3xl p-6 shadow-2xl animate-modal-reveal text-center`}
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className={`inline-block text-[12px] font-extrabold px-3 py-1 rounded-full ${activeTheme.badgeBg} ${activeTheme.badgeText} mb-3`}
            >
              SADECE {playerIdx + 1}. OYUNCU · {activeRoleLabel}
            </span>
            <p className="text-[18px] 2xl:text-[22px] font-bold text-white leading-relaxed">
              {activeQuirkLabel}
            </p>
            <button
              type="button"
              onClick={onToggleSecretPeek}
              className={`mt-5 w-full min-h-[48px] rounded-xl font-extrabold text-[15px] ${activeTheme.badgeBg} ${activeTheme.badgeText}`}
            >
              Gizle
            </button>
          </div>
        </div>
      )}

      {/* Center Stage */}
      <main className="flex-1 w-full max-w-4xl mx-auto flex flex-col items-center justify-center gap-5 2xl:gap-7 py-5">
        {/* 1A. BRIEFING FOR RADYO ZAPLAMA MODE */}
        {phase === 'BRIEFING' && mode === 'radyo' && (
          <div className="w-full max-w-2xl 2xl:max-w-3xl flex flex-col items-center gap-6 animate-stage-pop text-center">
            <div className="w-full bg-[#161c28]/95 border border-white/[0.1] rounded-3xl px-6 sm:px-9 2xl:px-12 py-7 sm:py-8 2xl:py-10 shadow-2xl">
              <div className="inline-flex items-center gap-1.5 text-[12.5px] 2xl:text-[15px] font-extrabold uppercase tracking-widest text-[#29c5f6] mb-2">
                <Radio className="w-4 h-4" />
                <span>Canlı Radyo Konusu</span>
              </div>

              <div className="flex items-center justify-center gap-2.5">
                <p className="font-display font-bold text-[22px] sm:text-[29px] 2xl:text-[38px] leading-snug text-white text-balance">
                  {radioTopic}
                </p>
                <button
                  type="button"
                  onClick={onRerollRadioTopic}
                  aria-label="Konuyu değiştir"
                  title="Başka yayın konusu ver"
                  className="w-9 h-9 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/70 hover:text-white flex items-center justify-center shrink-0 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 bg-[#f5b727]/15 border border-[#f5b727]/40 rounded-2xl px-4 py-2">
                <span className="text-[13px] 2xl:text-[15.5px] font-semibold text-white/80">
                  1. Spikerin Açılış Kelimesi:
                </span>
                <span className="font-display font-extrabold text-[17px] 2xl:text-[21px] text-[#f5b727]">
                  “{radioStartWord}”
                </span>
              </div>

              <p className="mt-3 text-[13px] 2xl:text-[15.5px] font-semibold text-white/70 max-w-xl mx-auto">
                İlk cümleden sonra sıra <strong className="text-white">3–15 sn arası rastgele</strong> yanar! Sırası yanan spiker, bir önceki spikerin <strong className="text-[#29c5f6]">kaldığı son kelimeden</strong> devam eder.
              </p>

              {/* Radio Stations per Player / Channel */}
              <div className="mt-6 pt-5 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                {radioStations.map((st, idx) => {
                  const theme = PLAYER_THEMES[idx as 0 | 1 | 2 | 3];
                  return (
                    <div
                      key={`${st.id}-${idx}`}
                      className={`bg-[#0e121a] border-2 ${theme.borderTint} rounded-2xl p-4 flex flex-col justify-between gap-2`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11.5px] 2xl:text-[13.5px] font-extrabold px-2.5 py-0.5 rounded-lg ${theme.badgeBg} ${theme.badgeText}`}
                        >
                          {playerCount > 1 ? `${idx + 1}. OYUNCU` : `KANAL ${idx + 1}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRerollStation(idx)}
                          aria-label="Spikeri değiştir"
                          title="Başka radyo kanalı ver"
                          className="w-8 h-8 rounded-lg bg-white/[0.07] hover:bg-white/[0.16] text-white/65 hover:text-white flex items-center justify-center shrink-0 transition-colors"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="font-display font-extrabold text-[17px] 2xl:text-[21px] text-white leading-snug">
                        {st.icon} {st.title}
                      </div>
                      <div className="text-[12.5px] 2xl:text-[14.5px] text-white/70 leading-snug">
                        {st.hint}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onConfirmBriefing}
              className="min-h-[60px] 2xl:min-h-[76px] min-w-[250px] 2xl:min-w-[330px] px-9 rounded-2xl bg-[#f5b727] hover:bg-[#ffc642] text-[#1c1200] font-display text-[21px] 2xl:text-[27px] font-extrabold inline-flex items-center justify-center gap-2.5 shadow-xl transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
            >
              <span className="w-3 h-3 rounded-full bg-[#d91b38] animate-rec-pulse" />
              <span>Yayını Başlat</span>
            </button>
          </div>
        )}

        {/* 1B. BRIEFING FOR STANDARD SCENE MODES */}
        {phase === 'BRIEFING' && mode !== 'radyo' && scenario && (
          <div className="w-full max-w-2xl 2xl:max-w-3xl flex flex-col items-center gap-6 animate-stage-pop text-center">
            <div className="w-full bg-[#161c28]/95 border border-white/[0.1] rounded-3xl px-6 sm:px-9 2xl:px-12 py-7 sm:py-8 2xl:py-11 shadow-2xl">
              <div className="text-[13.5px] 2xl:text-[17px] font-extrabold uppercase tracking-wider text-[#f5b727] mb-2.5">
                {scenario.title}
              </div>
              <p className="font-display font-bold text-[21px] sm:text-[28px] 2xl:text-[36px] leading-snug text-white text-balance">
                {scenarioText}
              </p>

              {/* Color-Coded Character Cards */}
              <div
                className={`mt-6 pt-5 border-t border-white/[0.08] grid gap-3 text-left ${
                  playerCount === 1 ? 'grid-cols-1 max-w-md mx-auto' : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {assignedRoles.map((role, idx) => {
                  const theme = PLAYER_THEMES[idx as 0 | 1 | 2 | 3];
                  const isQuirkOpen = revealedQuirkIdx === idx;
                  const hasSeenQuirk = seenQuirks.has(idx);

                  return (
                    <div
                      key={`${role}-${idx}`}
                      className={`bg-[#0e121a] border-2 ${theme.borderTint} rounded-2xl p-4 flex flex-col justify-between gap-2.5`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11.5px] 2xl:text-[13.5px] font-extrabold px-2.5 py-0.5 rounded-lg ${theme.badgeBg} ${theme.badgeText}`}
                        >
                          {playerCount > 1 ? `${idx + 1}. OYUNCU` : 'ROLÜN'}
                        </span>
                      </div>

                      <div className="font-display font-extrabold text-[18px] 2xl:text-[22px] text-white leading-tight">
                        {role}
                      </div>

                      {mode === 'sahne' && playerEmotions[idx] && (
                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <span className="text-[13.5px] 2xl:text-[16px] font-semibold text-white/80">
                            ({playerEmotions[idx]})
                          </span>
                          <button
                            type="button"
                            onClick={() => onRerollEmotion(idx)}
                            aria-label="Tavrı değiştir"
                            title="Başka tavır ver"
                            className="w-8 h-8 rounded-lg bg-white/[0.07] hover:bg-white/[0.16] text-white/65 hover:text-white flex items-center justify-center shrink-0 transition-colors"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {mode === 'yonetmen' && (
                        <div className="text-[12.5px] 2xl:text-[14.5px] text-white/55">
                          İlk söz doğal, sonra yönetmen kriz çıkaracak!
                        </div>
                      )}

                      {mode === 'gizli' && playerCount === 1 && (
                        <div className="text-[13.5px] 2xl:text-[16px] text-[#29c5f6] font-semibold leading-snug">
                          🤫 {playerQuirks[0]}
                        </div>
                      )}

                      {mode === 'gizli' && playerCount > 1 && (
                        <div className="pt-1">
                          {isQuirkOpen ? (
                            <div className="bg-[#161c28] rounded-xl p-3 border border-white/[0.1] space-y-2.5">
                              <p className="text-[13px] 2xl:text-[15px] font-semibold text-white leading-snug">
                                {playerQuirks[idx]}
                              </p>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => onRerollQuirk(idx)}
                                  className="h-8 px-2.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.16] text-[12px] font-bold text-white/80 inline-flex items-center gap-1"
                                >
                                  <RefreshCw className="w-3 h-3" />
                                  <span>Değiştir</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setRevealedQuirkIdx(null);
                                    setSeenQuirks((prev) => new Set(prev).add(idx));
                                  }}
                                  className={`flex-1 h-8 rounded-lg text-[12.5px] font-extrabold ${theme.badgeBg} ${theme.badgeText}`}
                                >
                                  Gizle ✓
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setRevealedQuirkIdx(idx)}
                              className={`w-full min-h-[38px] px-3 rounded-xl text-[12.5px] 2xl:text-[14.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                                hasSeenQuirk
                                  ? 'bg-white/[0.06] text-white/60 hover:text-white'
                                  : 'bg-white/[0.12] hover:bg-white/[0.2] text-white'
                              }`}
                            >
                              <Eye className="w-3.5 h-3.5 shrink-0" />
                              <span>
                                {hasSeenQuirk ? 'Görüldü (Tekrar Bak)' : 'Gizli Derdini Gör'}
                              </span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {flowMode === 'auto' && !(mode === 'gizli' && playerCount > 1) && (
              <div className="w-full max-w-xs h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#29c5f6] transition-[width] duration-150 ease-linear"
                  style={{ width: `${briefingPct}%` }}
                />
              </div>
            )}

            <button
              type="button"
              onClick={onConfirmBriefing}
              className="min-h-[60px] 2xl:min-h-[76px] min-w-[240px] 2xl:min-w-[320px] px-9 rounded-2xl bg-[#f5b727] hover:bg-[#ffc642] text-[#1c1200] font-display text-[21px] 2xl:text-[27px] font-extrabold inline-flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
            >
              <Check className="w-6 h-6" strokeWidth={3} />
              <span>Sahneye Geç</span>
            </button>
          </div>
        )}

        {/* 2. GENRE BRIEFING: Asymmetric Interlocking Genre Roles per Player! */}
        {phase === 'GENRE_BRIEFING' && activeGenre && (
          <div className="w-full max-w-2xl 2xl:max-w-3xl flex flex-col items-center gap-6 animate-stage-pop text-center">
            <div className="w-full bg-[#161c28]/95 border border-white/[0.1] rounded-3xl px-6 sm:px-10 py-8 sm:py-10 shadow-2xl">
              <div className="text-[12px] 2xl:text-[15px] font-extrabold uppercase tracking-widest text-[#29c5f6] mb-2">
                2. Perde · Aynı Sahne & Aynı Kelimeler
              </div>
              <div className="text-[52px] 2xl:text-[72px] leading-none my-2" aria-hidden="true">
                {activeGenre.icon}
              </div>
              <h2 className="font-display font-extrabold text-[32px] sm:text-[46px] 2xl:text-[60px] text-[#f5b727] tracking-tight leading-tight">
                {activeGenre.label}
              </h2>
              <p className="mt-2 text-[14.5px] sm:text-[16.5px] 2xl:text-[21px] text-white/70 max-w-lg mx-auto">
                {activeGenre.summary}
              </p>

              {/* Each character's SPECIFIC asymmetric role in this genre! */}
              <div
                className={`mt-6 pt-5 border-t border-white/[0.08] grid gap-2.5 text-left ${
                  playerCount === 1 ? 'grid-cols-1 max-w-md mx-auto' : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {assignedRoles.map((role, idx) => {
                  const theme = PLAYER_THEMES[idx as 0 | 1 | 2 | 3];
                  return (
                    <div
                      key={`${role}-${idx}`}
                      className={`bg-[#0e121a] border-2 ${theme.borderTint} rounded-2xl px-4 py-3`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md ${theme.badgeBg} ${theme.badgeText}`}
                        >
                          {playerCount > 1 ? `${idx + 1}. OYUNCU` : 'ROLÜN'}
                        </span>
                        <span className="text-[14px] 2xl:text-[17px] font-extrabold text-white truncate">
                          {role}
                        </span>
                      </div>
                      <div className="text-[13.5px] 2xl:text-[16px] font-semibold text-white/90 leading-snug">
                        → {activeGenre.roleCues[idx]}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-3 w-full max-w-md justify-center">
              <button
                type="button"
                onClick={onShuffleGenre}
                className="min-h-[58px] 2xl:min-h-[72px] px-6 rounded-2xl bg-white/[0.09] hover:bg-white/[0.17] text-white text-[16px] 2xl:text-[20px] font-bold inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727]"
              >
                <Shuffle className="w-5 h-5" />
                <span>Başka</span>
              </button>
              <button
                type="button"
                onClick={onStartGenreReplay}
                className="flex-1 min-h-[58px] 2xl:min-h-[72px] px-8 rounded-2xl bg-[#f5b727] hover:bg-[#ffc642] text-[#1c1200] font-display text-[20px] 2xl:text-[25px] font-extrabold inline-flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                <Play className="w-5 h-5" fill="currentColor" />
                <span>2. Perdeye Başla</span>
              </button>
            </div>
          </div>
        )}

        {/* 3A. ACTIVE PLAYING FOR RADYO ZAPLAMA MODE */}
        {isPlayingOrPaused && mode === 'radyo' && activeStation && (
          <div className="w-full max-w-2xl 2xl:max-w-4xl flex flex-col items-center gap-5 2xl:gap-7 text-center">
            {/* ON-AIR Turn Pill */}
            <div
              className={`inline-flex items-center gap-2.5 px-5 py-2 2xl:px-7 2xl:py-3 rounded-full shadow-lg transition-colors duration-200 ${activeTheme.badgeBg} ${activeTheme.badgeText}`}
            >
              <span className="w-3 h-3 rounded-full bg-[#d91b38] animate-rec-pulse shrink-0" />
              <span className="font-display font-extrabold text-[18px] sm:text-[22px] 2xl:text-[30px] tracking-tight">
                {playerCount > 1
                  ? `YAYINDA · ${playerIdx + 1}. OYUNCU`
                  : `YAYINDA · KANAL ${playerIdx + 1}`}
              </span>
            </div>

            {/* Giant Radio Station Card */}
            <div
              key={`radio-${stepIndex}`}
              className={`w-full min-h-[210px] sm:min-h-[255px] 2xl:min-h-[340px] rounded-[2rem] px-7 sm:px-12 py-9 flex flex-col items-center justify-center gap-3 shadow-[0_26px_65px_rgba(0,0,0,0.5)] animate-stage-pop ${
                phase === 'PAUSED'
                  ? 'bg-white/[0.08] text-white/45'
                  : `${activeTheme.cardBg} ${activeTheme.cardText}`
              }`}
            >
              {phase === 'PAUSED' ? (
                <span className="font-display font-extrabold text-[36px] sm:text-[52px]">
                  Yayın Duraklatıldı
                </span>
              ) : (
                <>
                  <span className="text-[46px] sm:text-[58px] 2xl:text-[74px] leading-none" aria-hidden="true">
                    {activeStation.icon}
                  </span>
                  <span className="font-display font-extrabold text-[28px] sm:text-[42px] 2xl:text-[58px] leading-tight tracking-tight text-balance">
                    {activeStation.title}
                  </span>
                  <span className="text-[14.5px] sm:text-[17px] 2xl:text-[22px] font-bold opacity-80 max-w-xl leading-snug">
                    {activeStation.hint}
                  </span>
                </>
              )}
            </div>

            {/* Critical Handoff Rule & Broadcast Topic Below Card */}
            {phase === 'PLAYING' && (
              <div
                key={`radio-cue-${stepIndex}`}
                className="flex flex-col items-center gap-2 animate-stage-pop max-w-2xl"
              >
                {stepIndex === 0 ? (
                  <div className="font-display font-bold text-[22px] sm:text-[30px] 2xl:text-[40px] text-white">
                    Açılış kelimesi:{' '}
                    <span className="text-[#f5b727]">“{radioStartWord}”</span>
                  </div>
                ) : (
                  <div className="font-display font-bold text-[21px] sm:text-[28px] 2xl:text-[38px] text-[#f5b727]">
                    ⚡ Önceki spikerin SON KELİMESİNDEN devam et!
                  </div>
                )}

                <div className="text-[14.5px] sm:text-[17px] 2xl:text-[22px] font-semibold text-white/75">
                  Konu: <strong className="text-white/95">{radioTopic}</strong>
                </div>

                <div className="mt-1 inline-flex items-center gap-2 bg-white/[0.06] border border-white/[0.08] px-3.5 py-1.5 rounded-full text-[12px] 2xl:text-[15px] font-bold text-white/60">
                  <span className="w-2 h-2 rounded-full bg-[#ff5475] animate-rec-pulse" />
                  <span>Sıra 3–15 sn içinde aniden değişir</span>
                </div>
              </div>
            )}

            {/* Progress Dots (Future speakers hidden in gray so nobody can predict who's next!) */}
            <div
              className="flex items-center justify-center flex-wrap gap-2 pt-1"
              role="tablist"
              aria-label="Frekans akışı"
            >
              {steps.map((st, i) => {
                const ownerTheme = PLAYER_THEMES[st.speakerIdx ?? 0];
                const isActive = i === stepIndex;
                const isDone = i < stepIndex;
                return (
                  <span
                    key={i}
                    style={{
                      backgroundColor: isActive || isDone ? ownerTheme.hex : 'rgba(255,255,255,0.2)',
                      opacity: isActive ? 1 : isDone ? 0.55 : 1,
                    }}
                    className={`h-2.5 rounded-full transition-all duration-200 ${
                      isActive ? 'w-8 shadow-md' : 'w-2.5'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* 3B. ACTIVE PLAYING FOR STANDARD WORD-CARD MODES */}
        {isPlayingOrPaused && mode !== 'radyo' && currentStep && (
          <div className="w-full max-w-2xl 2xl:max-w-4xl flex flex-col items-center gap-5 2xl:gap-7 text-center">
            {/* Color-Locked Character Turn Pill */}
            <div
              className={`inline-flex items-center gap-2.5 px-5 py-2 2xl:px-7 2xl:py-3 rounded-full shadow-lg transition-colors duration-200 ${activeTheme.badgeBg} ${activeTheme.badgeText}`}
            >
              <span className="font-display font-extrabold text-[18px] sm:text-[22px] 2xl:text-[30px] tracking-tight">
                {playerCount > 1
                  ? `${playerIdx + 1}. OYUNCU · ${activeRoleLabel}`
                  : activeRoleLabel}
              </span>
            </div>

            {/* Single Focal Word Card */}
            <div
              key={`card-${genreRound}-${stepIndex}`}
              className={`w-full min-h-[195px] sm:min-h-[245px] 2xl:min-h-[325px] rounded-[2rem] px-8 sm:px-12 py-9 flex flex-col items-center justify-center gap-2.5 shadow-[0_26px_65px_rgba(0,0,0,0.5)] animate-stage-pop ${
                phase === 'PAUSED'
                  ? 'bg-white/[0.08] text-white/45'
                  : `${activeTheme.cardBg} ${activeTheme.cardText}`
              }`}
            >
              {phase === 'PLAYING' && (
                <span className="text-[11.5px] sm:text-[13px] 2xl:text-[16px] font-extrabold uppercase tracking-[0.16em] opacity-55">
                  Cümlende Geçir
                </span>
              )}
              <span className="font-display font-extrabold text-[36px] sm:text-[56px] 2xl:text-[76px] leading-tight tracking-tight text-balance">
                {phase === 'PAUSED' ? 'Duraklatıldı' : currentStep.word}
              </span>
            </div>

            {/* Role-Coherent Acting Cue Directly Below the Word */}
            {phase === 'PLAYING' && (
              <div
                key={`cue-${genreRound}-${stepIndex}`}
                className="flex flex-col items-center gap-1.5 animate-stage-pop max-w-xl"
              >
                {mode === 'sahne' && !isGenreRound && activeEmotionLabel && (
                  <div className="inline-flex items-center justify-center gap-2.5">
                    <span className="font-display font-bold text-[22px] sm:text-[31px] 2xl:text-[42px] leading-snug text-white/95">
                      ({activeEmotionLabel})
                    </span>
                    <button
                      type="button"
                      onClick={() => onRerollEmotion(playerIdx)}
                      aria-label="Tavrı değiştir"
                      title="Başka tavır ver"
                      className="w-9 h-9 2xl:w-11 2xl:h-11 rounded-xl bg-white/[0.08] hover:bg-white/[0.18] text-white/60 hover:text-white flex items-center justify-center transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727]"
                    >
                      <RefreshCw className="w-4 h-4 2xl:w-5 2xl:h-5" />
                    </button>
                  </div>
                )}

                {isGenreRound && activeGenre && (
                  <>
                    <span className="inline-flex items-center gap-1.5 text-[13px] sm:text-[15px] 2xl:text-[19px] font-extrabold uppercase tracking-wider text-[#f5b727]">
                      <span aria-hidden="true">{activeGenre.icon}</span>
                      <span>{activeGenre.label}</span>
                    </span>
                    <span className="font-display font-bold text-[21px] sm:text-[30px] 2xl:text-[40px] leading-snug text-white/95">
                      ({activeGenre.roleCues[playerIdx]})
                    </span>
                  </>
                )}

                {mode === 'gizli' && (
                  <span className="font-display font-bold text-[20px] sm:text-[26px] 2xl:text-[34px] leading-snug text-white/85">
                    {playerCount === 1
                      ? `(${activeQuirkLabel})`
                      : '(gizli derdini belli etmeden oyna 🤫)'}
                  </span>
                )}

                {mode === 'yonetmen' && (
                  currentStep.directorCue ? (
                    <div className="bg-[#ff6b4a]/18 border border-[#ff6b4a]/50 rounded-2xl px-5 py-3 text-center">
                      <div className="inline-flex items-center gap-1.5 text-[11.5px] 2xl:text-[14px] font-extrabold uppercase tracking-widest text-[#ff896e] mb-0.5">
                        <Clapperboard className="w-3.5 h-3.5" />
                        <span>Yönetmen Müdahalesi</span>
                      </div>
                      <div className="font-display font-bold text-[19px] sm:text-[25px] 2xl:text-[33px] leading-snug text-white">
                        {currentStep.directorCue}
                      </div>
                    </div>
                  ) : (
                    <span className="text-[16px] sm:text-[20px] 2xl:text-[26px] font-semibold text-white/65">
                      (sahneyi doğal kur — birazdan yönetmen karışacak)
                    </span>
                  )
                )}
              </div>
            )}

            {flowMode === 'auto' && phase === 'PLAYING' && (
              <div className="w-full max-w-sm flex items-center gap-3">
                <div className="flex-1 h-1.5 bg-white/15 rounded-full overflow-hidden">
                  <div
                    className="h-full transition-[width] duration-150 ease-linear"
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor: activeTheme.hex,
                    }}
                  />
                </div>
                <span className="text-[13px] font-bold text-white/60 tabular-nums w-8 text-right">
                  {remainingSec}
                </span>
              </div>
            )}

            <div
              className="flex items-center justify-center flex-wrap gap-2 pt-1"
              role="tablist"
              aria-label="Sıra akışı"
            >
              {steps.map((_, i) => {
                const ownerIdx = (playerCount > 1 ? i % playerCount : 0) as 0 | 1 | 2 | 3;
                const ownerTheme = PLAYER_THEMES[ownerIdx];
                const isActive = i === stepIndex;
                const isDone = i < stepIndex;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onJumpToStep(i)}
                    aria-label={`Kart ${i + 1}`}
                    style={{
                      backgroundColor: ownerTheme.hex,
                      opacity: isActive ? 1 : isDone ? 0.55 : 0.24,
                    }}
                    className={`h-2.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isActive ? 'w-8 shadow-md' : 'w-2.5 hover:opacity-75'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Controls */}
      {isPlayingOrPaused && (
        <footer className="w-full max-w-md mx-auto flex items-center justify-center gap-3">
          {mode !== 'radyo' && (
            <button
              type="button"
              onClick={onPrevStep}
              disabled={stepIndex === 0}
              aria-label="Önceki"
              className="w-14 h-14 2xl:w-16 2xl:h-16 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] disabled:opacity-25 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727]"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <button
            type="button"
            onClick={onPauseToggle}
            aria-label={phase === 'PAUSED' ? 'Devam et' : 'Duraklat'}
            className="w-14 h-14 2xl:w-16 2xl:h-16 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727]"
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
            className={`flex-1 h-14 2xl:h-16 px-6 rounded-2xl font-display text-[19px] 2xl:text-[23px] font-extrabold inline-flex items-center justify-center gap-1.5 shadow-lg transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white ${activeTheme.badgeBg} ${activeTheme.badgeText}`}
          >
            {mode === 'radyo' ? (
              isLastStep ? (
                <>
                  <span>Yayını Bitir</span>
                  <ChevronRight className="w-5 h-5" />
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" fill="currentColor" />
                  <span>Şimdi Zapla</span>
                </>
              )
            ) : (
              <>
                <span>
                  {isLastStep
                    ? mode === 'sahne' && genreRound === 0
                      ? '2. Perde: Janra!'
                      : 'Sahneyi Bitir'
                    : 'Sonraki'}
                </span>
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </footer>
      )}
    </div>
  );
}
