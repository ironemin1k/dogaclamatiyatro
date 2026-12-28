import {
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Drama,
  Plus,
  Puzzle,
  Shuffle,
  Smile,
  UserCheck,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useMemo } from 'react';
import {
  AMBIENCE_META,
  CARD_COLORS,
  CARD_COLOR_CLASSES,
  EMOTIONS,
  EMOTION_CATEGORY_LABELS,
  GENRES,
  MODE_META,
  shuffleArray,
} from '../data/gameData';
import type {
  AmbienceType,
  DeckItem,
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
  deck: DeckItem;
  deckIndex: number;
  totalDecks: number;
  onPrevDeck: () => void;
  onNextDeck: () => void;
  onSelectDeck: (index: number) => void;
  allDecks: DeckItem[];
  previewSeed: number;
  onShufflePreview: () => void;
  flowMode: FlowMode;
  onFlowModeChange: (val: FlowMode) => void;
  speed: SpeedSetting;
  onSpeedChange: (val: SpeedSetting) => void;
  cardCount: number;
  onCardCountChange: (val: number) => void;
  onResetDefaults: () => void;
  onOpenCustomModal: () => void;
  customCount: number;
  emotionCategory: EmotionCategory | 'all';
  onEmotionCategoryChange: (cat: EmotionCategory | 'all') => void;
  ambienceEnabled: boolean;
  onToggleAmbience: () => void;
  ambienceVolume: number;
  onAmbienceVolumeChange: (vol: number) => void;
  onPreviewAmbience: (amb: AmbienceType) => void;
  isPreviewPlaying: boolean;
}

const MODE_OPTIONS: { id: GameMode; icon: typeof Drama }[] = [
  { id: 'senaryo', icon: Drama },
  { id: 'janra', icon: Clapperboard },
  { id: 'rol', icon: UserCheck },
  { id: 'kopru', icon: Puzzle },
  { id: 'duygu', icon: Smile },
];

export function DeckPanel({
  mode,
  onModeChange,
  playerCount,
  onPlayerCountChange,
  deck,
  deckIndex,
  totalDecks,
  onPrevDeck,
  onNextDeck,
  onSelectDeck,
  allDecks,
  previewSeed,
  onShufflePreview,
  flowMode,
  onFlowModeChange,
  speed,
  onSpeedChange,
  cardCount,
  onCardCountChange,
  onResetDefaults,
  onOpenCustomModal,
  customCount,
  emotionCategory,
  onEmotionCategoryChange,
  ambienceEnabled,
  onToggleAmbience,
  ambienceVolume,
  onAmbienceVolumeChange,
  onPreviewAmbience,
  isPreviewPlaying,
}: DeckPanelProps) {
  const previewWords = useMemo(
    () => shuffleArray(deck.words).slice(0, cardCount),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [deck.id, deck.words.length, cardCount, previewSeed]
  );

  const previewScenario = useMemo(
    () => deck.scenarios[previewSeed % deck.scenarios.length],
    [deck.scenarios, previewSeed]
  );

  const scenarioText =
    playerCount === 1 && previewScenario.soloText
      ? previewScenario.soloText
      : previewScenario.text;

  const activeRoles = previewScenario.roles.slice(0, playerCount);

  const filteredEmotions = useMemo(
    () =>
      emotionCategory === 'all'
        ? EMOTIONS
        : EMOTIONS.filter((e) => e.category === emotionCategory),
    [emotionCategory]
  );

  const previewEmotions = useMemo(
    () => shuffleArray(filteredEmotions).slice(0, Math.min(cardCount, filteredEmotions.length)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [previewSeed, mode, emotionCategory, cardCount]
  );

  const previewGenres = useMemo(
    () => shuffleArray(GENRES).slice(0, 5),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [previewSeed, mode]
  );

  const scenarioAmbience = AMBIENCE_META[previewScenario.ambience];

  return (
    <section className="flex flex-col w-full min-w-0">
      <div className="flex flex-wrap items-center justify-between mb-3 px-0.5 gap-2">
        <h2 className="font-display text-[17px] sm:text-[18px] 2xl:text-[22px] font-bold text-white/95">
          Sahneni Hazırla
        </h2>
        <button
          type="button"
          onClick={onResetDefaults}
          className="text-[12.5px] 2xl:text-[14.5px] font-semibold text-white/65 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] rounded px-1"
        >
          Varsayılana Dön
        </button>
      </div>

      <div className="flex-1 flex flex-col bg-[#2b1d63]/75 backdrop-blur-md border border-white/[0.09] rounded-3xl p-4 sm:p-6 2xl:p-8 shadow-[0_18px_40px_rgba(12,6,38,0.32)]">
        {/* Player Count Selector (1 to 4 Players) */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#180f3c]/80 border border-white/[0.08] rounded-2xl px-4 py-3 mb-4">
          <div className="flex items-center gap-2 text-[13.5px] 2xl:text-[16px] font-bold text-white">
            <Users className="w-4 h-4 2xl:w-5 2xl:h-5 text-[#ffd426] shrink-0" />
            <span>Kaç Kişi Oynuyor?</span>
          </div>
          <div className="flex items-center gap-1.5" role="group" aria-label="Oyuncu sayısı">
            {([1, 2, 3, 4] as PlayerCount[]).map((cnt) => {
              const active = playerCount === cnt;
              return (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => onPlayerCountChange(cnt)}
                  aria-pressed={active}
                  className={`min-h-[38px] 2xl:min-h-[46px] px-3.5 sm:px-4 rounded-xl text-[13px] 2xl:text-[15.5px] font-extrabold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] whitespace-nowrap ${
                    active
                      ? 'bg-[#ffd426] text-[#24145c] shadow-md'
                      : 'bg-white/[0.07] text-white/75 hover:bg-white/[0.14] hover:text-white'
                  }`}
                >
                  {cnt === 1 ? '1 (Tek)' : `${cnt} Kişi`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Mode Tabs (5 modes) */}
        <div
          className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4"
          role="tablist"
          aria-label="Oyun modları"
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
                className={`min-h-[56px] 2xl:min-h-[72px] flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-2xl border text-[12px] sm:text-[12.5px] 2xl:text-[15px] font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] ${
                  active
                    ? 'bg-[#24c9f7]/20 border-[#24c9f7] text-white shadow-[0_0_24px_rgba(36,201,247,0.18)]'
                    : 'bg-[#180f3c]/65 border-white/[0.08] text-white/70 hover:text-white hover:bg-[#180f3c]'
                }`}
              >
                <Icon className="w-[18px] h-[18px] 2xl:w-5 2xl:h-5 shrink-0" />
                <span className="truncate max-w-full">{MODE_META[opt.id].label}</span>
              </button>
            );
          })}
        </div>

        {/* Mode explanation + Shuffle */}
        <div className="flex items-center justify-between gap-3 bg-[#1a1140]/70 rounded-xl px-4 py-3 mb-4">
          <p className="text-[13.5px] sm:text-[14px] 2xl:text-[16.5px] text-white/85 leading-snug">
            {MODE_META[mode].desc}
          </p>
          <button
            type="button"
            onClick={onShufflePreview}
            className="flex items-center gap-1.5 text-[13px] 2xl:text-[15px] font-bold text-[#24c9f7] hover:text-[#6edeff] whitespace-nowrap shrink-0 min-h-[40px] px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#24c9f7]"
          >
            <Shuffle className="w-4 h-4" />
            <span>Yenile</span>
          </button>
        </div>

        {/* Emotion category filter when in Duygu Çarkı */}
        {mode === 'duygu' && (
          <div className="flex flex-wrap items-center gap-2 mb-4" aria-label="Duygu grubu seçimi">
            {(['all', 'enerji', 'sosyal', 'komedi', 'dramatik'] as const).map((cat) => {
              const active = emotionCategory === cat;
              const label = cat === 'all' ? `Tümü (${EMOTIONS.length})` : EMOTION_CATEGORY_LABELS[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onEmotionCategoryChange(cat)}
                  className={`min-h-[36px] 2xl:min-h-[44px] px-3.5 rounded-xl text-[12.5px] 2xl:text-[15px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] ${
                    active
                      ? 'bg-[#ffd426] text-[#24145c]'
                      : 'bg-[#180f3c]/75 text-white/70 hover:text-white hover:bg-[#180f3c]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Deck Preview Area */}
        <div className="flex-1 flex items-center gap-2 sm:gap-3 min-h-[230px] 2xl:min-h-[280px] mb-4">
          <button
            type="button"
            onClick={onPrevDeck}
            aria-label="Önceki deste"
            className="w-10 sm:w-12 2xl:w-14 h-20 2xl:h-24 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] text-white flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            <ChevronLeft className="w-5 h-5 2xl:w-7 2xl:h-7" />
          </button>

          <div className="flex-1 min-w-0">
            {mode === 'kopru' && (
              <div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 2xl:gap-3.5 animate-stage-pop"
                key={`kopru-${previewSeed}-${deck.id}`}
              >
                {previewWords.map((word, idx) => {
                  const color = CARD_COLORS[idx % CARD_COLORS.length];
                  return (
                    <button
                      key={`${word}-${idx}`}
                      type="button"
                      onClick={onShufflePreview}
                      className={`px-3 py-3.5 2xl:py-5 rounded-2xl font-bold text-[13.5px] sm:text-[14.5px] 2xl:text-[18px] text-center shadow-md transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white ${CARD_COLOR_CLASSES[color]}`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
            )}

            {(mode === 'senaryo' || mode === 'janra' || mode === 'rol') && (
              <div
                className="bg-[#180f3c]/85 border border-white/[0.08] rounded-2xl p-4 sm:p-5 2xl:p-7 flex flex-col gap-3 animate-stage-pop"
                key={`${mode}-${previewSeed}-${deck.id}-${playerCount}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[13px] 2xl:text-[16px] font-bold text-[#ffd426]">
                    {previewScenario.role}
                  </div>
                  <button
                    type="button"
                    onClick={() => onPreviewAmbience(previewScenario.ambience)}
                    title={`${scenarioAmbience.sourceLabel} — önizlemek için dokun`}
                    className={`inline-flex items-center gap-1.5 text-[11.5px] 2xl:text-[14px] font-bold px-2.5 py-1 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#24c9f7] ${
                      isPreviewPlaying
                        ? 'bg-[#24c9f7]/25 text-[#6edeff] ring-1 ring-[#24c9f7]/50'
                        : 'bg-white/[0.08] text-white/75 hover:text-white hover:bg-white/[0.14]'
                    }`}
                  >
                    <span aria-hidden="true">{scenarioAmbience.icon}</span>
                    <span>{scenarioAmbience.shortLabel}</span>
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

                <p className="text-[14.5px] sm:text-[16.5px] 2xl:text-[21px] font-semibold leading-relaxed text-white">
                  {scenarioText}
                </p>

                {/* Roles preview tailored to player count */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11.5px] 2xl:text-[13.5px] font-bold text-white/55 mr-1">
                    {playerCount === 1 ? 'Rol:' : 'Roller:'}
                  </span>
                  {activeRoles.map((r, i) => (
                    <span
                      key={`${r}-${i}`}
                      className="text-[11.5px] 2xl:text-[14px] font-bold px-2.5 py-1 rounded-lg bg-white/[0.1] text-[#fff3c4]"
                    >
                      {playerCount > 1 ? `${i + 1}. Oyuncu: ` : ''}
                      {r}
                    </span>
                  ))}
                </div>

                {mode === 'janra' ? (
                  <div className="pt-1">
                    <div className="text-[11.5px] 2xl:text-[13.5px] text-white/55 mb-1.5">
                      2. turda gelebilecek örnek janralar ({GENRES.length} janra):
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {previewGenres.map((g, idx) => {
                        const color = CARD_COLORS[idx % CARD_COLORS.length];
                        return (
                          <span
                            key={g.id}
                            className={`text-[12px] 2xl:text-[14.5px] font-bold px-2.5 py-1 rounded-lg ${CARD_COLOR_CLASSES[color]}`}
                          >
                            {g.icon} {g.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="pt-1">
                    <div className="text-[11.5px] 2xl:text-[13.5px] text-white/55 mb-1.5">
                      Önce sahneyi oku → "Anladım" deyince kelimeler gelecek:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {previewWords.slice(0, 6).map((word, idx) => {
                        const color = CARD_COLORS[idx % CARD_COLORS.length];
                        return (
                          <span
                            key={`${word}-${idx}`}
                            className={`text-[12px] 2xl:text-[14.5px] font-bold px-2.5 py-1 rounded-lg ${CARD_COLOR_CLASSES[color]}`}
                          >
                            {word}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {mode === 'duygu' && (
              <div
                className="bg-[#180f3c]/85 border border-white/[0.08] rounded-2xl p-4 sm:p-5 2xl:p-7 flex flex-col gap-3 animate-stage-pop"
                key={`duygu-${previewSeed}-${deck.id}-${emotionCategory}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[13px] 2xl:text-[16px] font-bold text-[#ffd426]">
                    {previewScenario.role}
                  </div>
                  <button
                    type="button"
                    onClick={() => onPreviewAmbience(previewScenario.ambience)}
                    className={`inline-flex items-center gap-1.5 text-[11.5px] 2xl:text-[14px] font-bold px-2.5 py-1 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#24c9f7] ${
                      isPreviewPlaying
                        ? 'bg-[#24c9f7]/25 text-[#6edeff] ring-1 ring-[#24c9f7]/50'
                        : 'bg-white/[0.08] text-white/75 hover:text-white hover:bg-white/[0.14]'
                    }`}
                  >
                    <span aria-hidden="true">{scenarioAmbience.icon}</span>
                    <span>{scenarioAmbience.shortLabel}</span>
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

                <p className="text-[14.5px] sm:text-[16.5px] 2xl:text-[21px] font-semibold leading-relaxed text-white">
                  {scenarioText}
                </p>

                <div className="text-[11.5px] 2xl:text-[13.5px] text-white/55">
                  Değişecek duygular ({filteredEmotions.length} duygu arasından):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {previewEmotions.map((em, idx) => {
                    const color = CARD_COLORS[idx % CARD_COLORS.length];
                    return (
                      <span
                        key={em.label}
                        className={`text-[12px] 2xl:text-[14.5px] font-bold px-2.5 py-1 rounded-lg ${CARD_COLOR_CLASSES[color]}`}
                      >
                        {em.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onNextDeck}
            aria-label="Sonraki deste"
            className="w-10 sm:w-12 2xl:w-14 h-20 2xl:h-24 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] text-white flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            <ChevronRight className="w-5 h-5 2xl:w-7 2xl:h-7" />
          </button>
        </div>

        {/* Deck pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 mb-4" aria-label="Konu desteleri">
          {allDecks.map((d, idx) => {
            const active = idx === deckIndex;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => onSelectDeck(idx)}
                className={`text-left px-3 py-2.5 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] ${
                  active
                    ? 'bg-[#ffd426]/16 border-[#ffd426]/80 text-white'
                    : 'bg-white/[0.05] border-white/[0.07] text-white/75 hover:bg-white/[0.1] hover:text-white'
                }`}
              >
                <div className="text-[12.5px] 2xl:text-[14.5px] font-bold truncate">
                  {d.title}
                </div>
                <div className="text-[11px] 2xl:text-[12.5px] text-white/55 truncate mt-0.5 tabular-nums">
                  {d.words.length} ifade · {d.scenarios.length} sahne
                </div>
              </button>
            );
          })}
        </div>

        {/* Flow / Speed / Count / Ambient Audio controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <label className="bg-[#180f3c]/80 rounded-xl px-3.5 py-2.5 flex flex-col gap-0.5 cursor-pointer focus-within:ring-4 focus-within:ring-[#24c9f7]">
            <span className="text-[11px] 2xl:text-[13px] font-semibold text-white/55">
              Akış / Baskı
            </span>
            <select
              value={flowMode}
              onChange={(e) => onFlowModeChange(e.target.value as FlowMode)}
              className="bg-transparent text-[13.5px] 2xl:text-[16px] font-bold text-white outline-none w-full cursor-pointer min-h-[28px]"
            >
              <option value="manual" className="bg-[#231557] text-white">
                Kendi Hızında (Baskısız)
              </option>
              <option value="auto" className="bg-[#231557] text-white">
                Otomatik Akış
              </option>
            </select>
          </label>

          <label className="bg-[#180f3c]/80 rounded-xl px-3.5 py-2.5 flex flex-col gap-0.5 cursor-pointer focus-within:ring-4 focus-within:ring-[#24c9f7]">
            <span className="text-[11px] 2xl:text-[13px] font-semibold text-white/55">
              Geçiş Hızı
            </span>
            <select
              value={speed}
              onChange={(e) => onSpeedChange(e.target.value as SpeedSetting)}
              disabled={flowMode === 'manual'}
              className="bg-transparent text-[13.5px] 2xl:text-[16px] font-bold text-white outline-none w-full cursor-pointer disabled:opacity-45 min-h-[28px]"
            >
              <option value="slow" className="bg-[#231557] text-white">
                Rahat (12 sn)
              </option>
              <option value="normal" className="bg-[#231557] text-white">
                Normal (8.5 sn)
              </option>
              <option value="fast" className="bg-[#231557] text-white">
                Hızlı (5.5 sn)
              </option>
            </select>
          </label>

          <label className="bg-[#180f3c]/80 rounded-xl px-3.5 py-2.5 flex flex-col gap-0.5 cursor-pointer focus-within:ring-4 focus-within:ring-[#24c9f7]">
            <span className="text-[11px] 2xl:text-[13px] font-semibold text-white/55">
              Kart Sayısı
            </span>
            <select
              value={cardCount}
              onChange={(e) => onCardCountChange(Number(e.target.value))}
              className="bg-transparent text-[13.5px] 2xl:text-[16px] font-bold text-white outline-none w-full cursor-pointer min-h-[28px]"
            >
              <option value={4} className="bg-[#231557] text-white">
                4 Kart (Kısa)
              </option>
              <option value={6} className="bg-[#231557] text-white">
                6 Kart (İdeal)
              </option>
              <option value={8} className="bg-[#231557] text-white">
                8 Kart (Tam Tur)
              </option>
              <option value={10} className="bg-[#231557] text-white">
                10 Kart (Maraton)
              </option>
            </select>
          </label>

          {/* Compact real ambient audio control */}
          <div className="bg-[#180f3c]/80 rounded-xl px-3.5 py-2.5 flex flex-col justify-between gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] 2xl:text-[13px] font-semibold text-white/55">
                Gerçek Ortam Sesi
              </span>
              <span className="text-[11px] font-bold text-[#ffd426] tabular-nums">
                {ambienceEnabled ? `${Math.round(ambienceVolume * 100)}%` : 'Kapalı'}
              </span>
            </div>
            <div className="flex items-center gap-2 min-h-[28px]">
              <button
                type="button"
                onClick={onToggleAmbience}
                aria-label={ambienceEnabled ? 'Ortam sesini kapat' : 'Ortam sesini aç'}
                className="text-white/80 hover:text-[#ffd426] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426] rounded shrink-0"
              >
                {ambienceEnabled && ambienceVolume > 0 ? (
                  <Volume2 className="w-4 h-4 text-[#24c9f7]" />
                ) : (
                  <VolumeX className="w-4 h-4 text-white/45" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={0.85}
                step={0.02}
                value={ambienceVolume}
                onChange={(e) => onAmbienceVolumeChange(Number(e.target.value))}
                disabled={!ambienceEnabled}
                aria-label="Gerçek ortam sesi düzeyi"
                className="stage-slider w-full disabled:opacity-40"
              />
            </div>
          </div>
        </div>

        {/* Custom cards trigger */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12.5px] 2xl:text-[14.5px]">
          <span className="text-white/55 tabular-nums">
            Deste {deckIndex + 1}/{totalDecks} · {deck.sub}
          </span>
          <button
            type="button"
            onClick={onOpenCustomModal}
            className="inline-flex items-center gap-1.5 font-bold text-[#24c9f7] hover:text-[#6edeff] py-1.5 px-3 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#24c9f7]"
          >
            <Plus className="w-4 h-4" />
            <span>
              Kendi Kelimeni veya Senaryonu Ekle
              {customCount > 0 ? ` (${customCount})` : ''}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
