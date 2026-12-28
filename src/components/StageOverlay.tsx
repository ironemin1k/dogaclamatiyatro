import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Mic,
  Pause,
  Play,
  Shuffle,
  Sparkles,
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
  genreRound: number; // 0 = original, 1+ = genre replay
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
  const playerNum = playerIdx + 1;
  const activeRoleLabel = assignedRoles[playerIdx] ?? '';
  const activeSecretTask = secretTasks[playerIdx] ?? '';

  const scenarioText =
    scenario && playerCount === 1 && scenario.soloText
      ? scenario.soloText
      : scenario?.text ?? '';

  const progressPct =
    flowMode === 'manual'
      ? total > 0
        ? ((stepIndex + 1) / total) * 100
        : 0
      : Math.min(100, (stepElapsedMs / Math.max(1, stepDurationMs)) * 100);

  const briefingPct = Math.min(100, (briefingElapsedMs / Math.max(1, briefingDurationMs)) * 100);
  const briefingRemainingSec = Math.max(0, Math.ceil((briefingDurationMs - briefingElapsedMs) / 1000));
  const remainingSec = Math.max(0, Math.ceil((stepDurationMs - stepElapsedMs) / 1000));
  const isLastStep = stepIndex >= total - 1;
  const ambienceMeta = activeAmbience ? AMBIENCE_META[activeAmbience] : null;

  const playerBadgeColors = [
    'bg-[#24c9f7] text-[#05202b]',
    'bg-[#ff8f24] text-[#241000]',
    'bg-[#18d470] text-[#032613]',
    'bg-[#ffd426] text-[#291c00]',
  ];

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
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[14px] 2xl:text-[18px] font-bold">
          <span className="text-white">{MODE_META[mode].stageTitle}</span>
          {mode === 'janra' && phase !== 'BRIEFING' && (
            <>
              <span className="text-white/35" aria-hidden="true">·</span>
              <span className="text-[#ffd426]">
                {genreRound === 0 ? '1. Tur (Normal)' : `${genreRound + 1}. Tur · Janra Tekrarı`}
              </span>
            </>
          )}
          {phase !== 'BRIEFING' && phase !== 'GENRE_BRIEFING' && (
            <>
              <span className="text-white/35" aria-hidden="true">·</span>
              <span className="text-white/85 tabular-nums">
                {stepIndex + 1} / {total}
              </span>
            </>
          )}
          {playerCount > 1 && (phase === 'PLAYING' || phase === 'PAUSED') && (
            <>
              <span className="text-white/35" aria-hidden="true">·</span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12.5px] 2xl:text-[16px] font-extrabold ${
                  playerBadgeColors[playerIdx % playerBadgeColors.length]
                }`}
              >
                <Users className="w-3.5 h-3.5 2xl:w-4 2xl:h-4" />
                <span>
                  {playerNum}. Oyuncu{activeRoleLabel ? ` · ${activeRoleLabel}` : ''}
                </span>
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {ambienceMeta && (
            <button
              type="button"
              onClick={onToggleAmbience}
              aria-label={ambienceEnabled ? 'Ortam sesini sustur' : 'Ortam sesini aç'}
              title={ambienceMeta.sourceLabel}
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
      <main className="flex-1 w-full max-w-5xl 2xl:max-w-6xl mx-auto flex flex-col items-center justify-center gap-5 2xl:gap-7">
        {/* PHASE 1: DEDICATED BRIEFING SCREEN (Read & understand first!) */}
        {phase === 'BRIEFING' && (
          <div className="w-full max-w-4xl 2xl:max-w-5xl animate-stage-pop flex flex-col items-center gap-5 2xl:gap-7">
            <div className="text-[13px] 2xl:text-[17px] font-extrabold uppercase tracking-widest text-[#24c9f7]">
              {mode === 'kopru'
                ? 'Hazırlık · Ortamını Hisset'
                : '1. Adım · Durumu ve Rolleri Oku'}
            </div>

            <div className="w-full bg-[#160d3b]/90 border border-white/[0.14] rounded-3xl px-6 sm:px-10 2xl:px-14 py-7 sm:py-9 2xl:py-12 text-center shadow-2xl">
              {scenario && (
                <>
                  <div className="text-[14px] 2xl:text-[19px] font-extrabold text-[#ffd426] mb-3">
                    {scenario.role}
                  </div>
                  <p className="font-display font-bold text-[22px] sm:text-[31px] 2xl:text-[42px] leading-snug text-white text-balance">
                    {scenarioText}
                  </p>
                </>
              )}

              {mode === 'kopru' && !scenario && (
                <p className="font-display font-bold text-[24px] sm:text-[34px] text-white">
                  Kelimeler sırayla ekrana gelecek. Her ifadeyi bir önceki cümlene bağlayarak konuş.
                </p>
              )}

              {/* Assigned Roles Card */}
              {assignedRoles.length > 0 && mode !== 'kopru' && (
                <div className="mt-7 pt-6 border-t border-white/[0.1]">
                  <div className="text-[12.5px] 2xl:text-[16px] font-bold text-white/60 mb-3">
                    {playerCount === 1 ? 'Senin Rolün:' : 'Oyuncu Rolleri:'}
                  </div>
                  <div
                    className={`grid gap-2.5 sm:gap-3 ${
                      playerCount === 1
                        ? 'grid-cols-1 max-w-sm mx-auto'
                        : playerCount === 2
                          ? 'grid-cols-1 sm:grid-cols-2'
                          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                    }`}
                  >
                    {assignedRoles.map((role, idx) => (
                      <div
                        key={`${role}-${idx}`}
                        className="bg-white/[0.07] border border-white/[0.1] rounded-2xl px-4 py-3 text-center"
                      >
                        <div className="text-[11.5px] 2xl:text-[14px] font-bold text-white/60 mb-1">
                          {playerCount === 1 ? 'Tek Kişi' : `${idx + 1}. Oyuncu`}
                        </div>
                        <div className="text-[15.5px] 2xl:text-[20px] font-extrabold text-[#fff3c4]">
                          {role}
                        </div>
                        {mode === 'rol' && secretTasks[idx] && (
                          <div className="mt-2 text-[12px] 2xl:text-[14.5px] text-[#24c9f7] leading-snug">
                            🎯 {secretTasks[idx]}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {ambienceMeta && (
                <div className="mt-5 inline-flex items-center gap-2 text-[12.5px] 2xl:text-[15px] text-white/65">
                  <span>{ambienceMeta.icon}</span>
                  <span>
                    Arka plan: <strong className="text-white/90">{ambienceMeta.label}</strong>
                    {' '}({ambienceMeta.sourceLabel})
                  </span>
                </div>
              )}
            </div>

            {flowMode === 'auto' && (
              <div className="w-full max-w-xl">
                <div className="flex items-center justify-between text-[12.5px] 2xl:text-[15px] font-bold text-white/70 mb-1.5 tabular-nums">
                  <span>Okuma süresi</span>
                  <span>{briefingRemainingSec} sn</span>
                </div>
                <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#24c9f7] transition-[width] duration-150 ease-linear"
                    style={{ width: `${briefingPct}%` }}
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={onConfirmBriefing}
              className="min-h-[60px] 2xl:min-h-[76px] min-w-[260px] 2xl:min-w-[340px] px-9 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-display text-[20px] 2xl:text-[26px] font-extrabold inline-flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(255,212,38,0.3)] transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
            >
              <Check className="w-6 h-6 2xl:w-7 2xl:h-7" strokeWidth={3} />
              <span>Anladım, Başlayalım!</span>
            </button>
          </div>
        )}

        {/* PHASE 2 (JANRA MODE): GENRE REPLAY ANNOUNCEMENT */}
        {phase === 'GENRE_BRIEFING' && activeGenre && (
          <div className="w-full max-w-4xl 2xl:max-w-5xl animate-stage-pop flex flex-col items-center gap-5 2xl:gap-7 text-center">
            <div className="inline-flex items-center gap-2 bg-[#ff8f24]/20 border border-[#ff8f24]/50 text-[#ffd426] px-4 py-1.5 rounded-full text-[13px] 2xl:text-[17px] font-extrabold uppercase tracking-wider">
              <Clapperboard className="w-4 h-4 2xl:w-5 2xl:h-5" />
              <span>Yönetmen Komutu · Janra Tekrarı</span>
            </div>

            <div className="w-full bg-[#160d3b]/90 border border-white/[0.14] rounded-3xl px-6 sm:px-10 2xl:px-14 py-8 sm:py-10 2xl:py-14 shadow-2xl">
              <p className="text-[14.5px] 2xl:text-[19px] font-semibold text-white/75 mb-3">
                Şimdi <strong className="text-white">AYNI sahne, AYNI roller</strong> ve{' '}
                <strong className="text-white">AYNI kelimelerle</strong> tekrar oynuyorsunuz!
              </p>
              <div className="text-[52px] 2xl:text-[72px] leading-none my-3" aria-hidden="true">
                {activeGenre.icon}
              </div>
              <h2 className="font-display font-extrabold text-[34px] sm:text-[48px] 2xl:text-[62px] text-[#ffd426] tracking-tight leading-tight">
                {activeGenre.label}
              </h2>
              <p className="mt-4 text-[16px] sm:text-[20px] 2xl:text-[26px] text-white/90 font-semibold leading-relaxed max-w-2xl mx-auto">
                {activeGenre.hint}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full max-w-xl justify-center">
              <button
                type="button"
                onClick={onShuffleGenre}
                className="min-h-[56px] 2xl:min-h-[70px] px-6 rounded-2xl bg-white/[0.1] hover:bg-white/[0.18] text-white text-[16px] 2xl:text-[20px] font-bold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
              >
                <Shuffle className="w-5 h-5" />
                <span>Başka Janra</span>
              </button>
              <button
                type="button"
                onClick={onStartGenreReplay}
                className="min-h-[56px] 2xl:min-h-[70px] flex-1 px-8 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-display text-[19px] 2xl:text-[25px] font-extrabold inline-flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                <Play className="w-5 h-5" fill="currentColor" />
                <span>Janrayla Oyna!</span>
              </button>
            </div>
          </div>
        )}

        {/* PHASE 3: ACTIVE PLAYING / PAUSED */}
        {(phase === 'PLAYING' || phase === 'PAUSED') && (
          <>
            {/* Active Genre Banner during Janra Replay */}
            {mode === 'janra' && activeGenre && genreRound > 0 && (
              <div className="w-full max-w-4xl 2xl:max-w-5xl bg-[#ff8f24]/20 border border-[#ff8f24]/55 rounded-2xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-center gap-2 text-center">
                <span className="text-[20px]" aria-hidden="true">{activeGenre.icon}</span>
                <span className="font-display font-extrabold text-[16px] sm:text-[19px] 2xl:text-[24px] text-[#ffd426]">
                  {activeGenre.label}
                </span>
                <span className="text-[13px] 2xl:text-[16px] text-white/85">
                  — {activeGenre.hint}
                </span>
              </div>
            )}

            {/* Tempo Progress Bar */}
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

            {/* Scenario Header for senaryo / janra / rol */}
            {(mode === 'senaryo' || mode === 'janra' || mode === 'rol') && scenario && (
              <>
                <div className="w-full max-w-4xl 2xl:max-w-5xl bg-[#160d3b]/85 border border-white/[0.14] rounded-3xl px-5 sm:px-8 2xl:px-11 py-5 2xl:py-7 text-center shadow-2xl">
                  <div className="text-[12.5px] 2xl:text-[17px] font-extrabold text-[#24c9f7] tracking-wide mb-1.5">
                    {scenario.role}
                    {activeRoleLabel ? ` · Sıra: ${activeRoleLabel}` : ''}
                  </div>
                  <p className="font-display font-bold text-[19px] sm:text-[25px] 2xl:text-[34px] leading-snug text-white text-balance">
                    {scenarioText}
                  </p>
                  {mode === 'rol' && activeSecretTask && (
                    <div className="mt-3.5 inline-flex items-center gap-2 bg-[#24c9f7]/15 border border-[#24c9f7]/40 text-[#9ce8ff] px-4 py-1.5 rounded-xl text-[13px] 2xl:text-[17px] font-bold">
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>Görev: {activeSecretTask}</span>
                    </div>
                  )}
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
                    {activeRoleLabel ? ` · Sıra: ${activeRoleLabel}` : ''}
                  </div>
                  <p className="font-display font-bold text-[21px] sm:text-[29px] 2xl:text-[40px] leading-snug text-white text-balance mb-6">
                    {scenarioText}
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

      {/* Bottom Stage Controls (Only during PLAYING / PAUSED) */}
      {(phase === 'PLAYING' || phase === 'PAUSED') && (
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
            className="min-h-[52px] 2xl:min-h-[66px] flex-1 sm:flex-initial sm:min-w-[230px] 2xl:min-w-[290px] px-6 2xl:px-8 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] text-[16px] 2xl:text-[21px] font-extrabold inline-flex items-center justify-center gap-1.5 shadow-lg transition-transform duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            <span>
              {isLastStep
                ? mode === 'janra' && genreRound === 0
                  ? 'Janra Turuna Geç!'
                  : 'Turu Tamamla'
                : 'Sonraki Kart'}
            </span>
            <ChevronRight className="w-5 h-5 2xl:w-6 2xl:h-6" />
          </button>
        </footer>
      )}
    </div>
  );
}
