import {
  ChevronLeft,
  ChevronRight,
  Drama,
  Plus,
  Puzzle,
  Shuffle,
  Smile,
  Wind,
} from 'lucide-react';
import { useMemo } from 'react';
import {
  BREATH_PHRASES,
  CARD_COLORS,
  CARD_COLOR_CLASSES,
  EMOTIONS,
  MODE_META,
  shuffleArray,
} from '../data/gameData';
import type {
  DeckItem,
  FlowMode,
  GameMode,
  SpeedSetting,
} from '../types/game';

interface DeckPanelProps {
  mode: GameMode;
  onModeChange: (mode: GameMode) => void;
  deck: DeckItem;
  deckIndex: number;
  totalDecks: number;
  onPrevDeck: () => void;
  onNextDeck: () => void;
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
}

const MODE_OPTIONS: { id: GameMode; icon: typeof Drama }[] = [
  { id: 'senaryo', icon: Drama },
  { id: 'kopru', icon: Puzzle },
  { id: 'duygu', icon: Smile },
  { id: 'nefes', icon: Wind },
];

export function DeckPanel({
  mode,
  onModeChange,
  deck,
  deckIndex,
  totalDecks,
  onPrevDeck,
  onNextDeck,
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

  const previewEmotions = useMemo(
    () => shuffleArray(EMOTIONS).slice(0, 4),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [previewSeed, mode]
  );

  const previewPhrases = useMemo(
    () => shuffleArray(BREATH_PHRASES).slice(0, 4),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [previewSeed, mode]
  );

  return (
    <section className="flex flex-col h-full min-w-0">
      <div className="flex items-center justify-between mb-3 px-0.5 gap-2">
        <h2 className="font-display text-[16px] font-bold text-white/95">
          2. Oyun Modunu ve Kartlarını Seç
        </h2>
        <button
          type="button"
          onClick={onResetDefaults}
          className="text-[12.5px] font-semibold text-white/65 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426] rounded"
        >
          Varsayılana Dön
        </button>
      </div>

      <div className="flex-1 flex flex-col bg-[#2b1d63]/75 backdrop-blur-md border border-white/[0.09] rounded-3xl p-4 sm:p-5 shadow-[0_18px_40px_rgba(12,6,38,0.32)]">
        {/* Interactive Mode Tabs */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3.5"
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
                className={`min-h-[54px] flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-2xl border text-[12.5px] font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426] whitespace-nowrap ${
                  active
                    ? 'bg-[#24c9f7]/20 border-[#24c9f7] text-white'
                    : 'bg-[#180f3c]/65 border-white/[0.08] text-white/65 hover:text-white hover:bg-[#180f3c]'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="truncate max-w-full">{MODE_META[opt.id].label}</span>
              </button>
            );
          })}
        </div>

        {/* Mode explanation + Shuffle */}
        <div className="flex items-center justify-between gap-3 bg-[#1a1140]/70 rounded-xl px-3.5 py-2.5 mb-3.5">
          <p className="text-[13px] text-white/85 leading-snug">
            {MODE_META[mode].desc}
          </p>
          <button
            type="button"
            onClick={onShufflePreview}
            className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#24c9f7] hover:text-[#6edeff] whitespace-nowrap shrink-0 min-h-[36px] px-2 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24c9f7]"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Yenile</span>
          </button>
        </div>

        {/* Deck Preview Area */}
        <div className="flex-1 flex items-center gap-2 min-h-[210px] mb-3.5">
          <button
            type="button"
            onClick={onPrevDeck}
            aria-label="Önceki deste"
            className="w-9 sm:w-10 h-16 rounded-xl bg-white/[0.07] hover:bg-white/[0.15] text-white flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 min-w-0">
            {mode === 'kopru' && (
              <div className="grid grid-cols-2 gap-2.5 animate-stage-pop" key={`kopru-${previewSeed}-${deck.id}`}>
                {previewWords.map((word, idx) => {
                  const color = CARD_COLORS[idx % CARD_COLORS.length];
                  return (
                    <button
                      key={`${word}-${idx}`}
                      type="button"
                      onClick={onShufflePreview}
                      className={`px-3 py-3 rounded-xl font-bold text-[13.5px] text-center truncate shadow-md transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] ${CARD_COLOR_CLASSES[color]}`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
            )}

            {mode === 'senaryo' && (
              <div
                className="bg-[#180f3c]/85 rounded-2xl p-4 flex flex-col gap-2.5 animate-stage-pop"
                key={`senaryo-${previewSeed}-${deck.id}`}
              >
                <div className="text-[12px] font-bold text-[#ffd426]">
                  {previewScenario.role}
                </div>
                <p className="text-[14.5px] font-semibold leading-relaxed text-white">
                  {previewScenario.text}
                </p>
                <div className="text-[12px] text-white/55 pt-1">
                  Cümlende kullanabileceğin kalıplar:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {previewWords.map((word, idx) => {
                    const color = CARD_COLORS[idx % CARD_COLORS.length];
                    return (
                      <span
                        key={`${word}-${idx}`}
                        className={`text-[12px] font-bold px-2.5 py-1 rounded-lg ${CARD_COLOR_CLASSES[color]}`}
                      >
                        {word}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {mode === 'duygu' && (
              <div
                className="bg-[#180f3c]/85 rounded-2xl p-4 flex flex-col gap-2.5 animate-stage-pop"
                key={`duygu-${previewSeed}-${deck.id}`}
              >
                <div className="text-[12px] font-bold text-[#ffd426]">
                  Tonlama ve Duygu Çarkı
                </div>
                <p className="text-[14.5px] font-semibold leading-relaxed text-white">
                  {previewScenario.text}
                </p>
                <div className="text-[12px] text-white/55 pt-1">
                  Sahne boyunca değişecek duygular:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {previewEmotions.map((em, idx) => {
                    const color = CARD_COLORS[idx % CARD_COLORS.length];
                    return (
                      <span
                        key={em.label}
                        className={`text-[12px] font-bold px-2.5 py-1 rounded-lg ${CARD_COLOR_CLASSES[color]}`}
                      >
                        {em.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {mode === 'nefes' && (
              <div className="flex flex-col gap-2 animate-stage-pop" key={`nefes-${previewSeed}`}>
                {previewPhrases.map((phrase, idx) => (
                  <div
                    key={phrase}
                    className={`px-3.5 py-2.5 rounded-xl text-[13.5px] font-bold leading-snug ${
                      idx === 0
                        ? 'bg-[#24c9f7] text-[#05202b] shadow-md'
                        : 'bg-white/[0.07] text-white/85'
                    }`}
                  >
                    {phrase}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onNextDeck}
            aria-label="Sonraki deste"
            className="w-9 sm:w-10 h-16 rounded-xl bg-white/[0.07] hover:bg-white/[0.15] text-white flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Deck switcher */}
        <button
          type="button"
          onClick={onNextDeck}
          className="w-full text-center bg-white/[0.09] hover:bg-white/[0.14] rounded-2xl px-4 py-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426] mb-3.5"
        >
          <div className="text-[15px] font-bold text-white flex items-center justify-center gap-2">
            <span>{deck.title}</span>
          </div>
          <div className="text-[12px] text-white/65 mt-0.5 tabular-nums">
            {deck.sub} · Deste {deckIndex + 1}/{totalDecks} · Değiştirmek için dokun
          </div>
        </button>

        {/* Flow / Speed / Count selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <label className="bg-[#180f3c]/80 rounded-xl px-3 py-2 flex flex-col gap-0.5 cursor-pointer focus-within:ring-2 focus-within:ring-[#24c9f7]">
            <span className="text-[11px] font-semibold text-white/55">Akış / Baskı</span>
            <select
              value={flowMode}
              onChange={(e) => onFlowModeChange(e.target.value as FlowMode)}
              className="bg-transparent text-[13.5px] font-bold text-white outline-none w-full cursor-pointer min-h-[28px]"
            >
              <option value="manual" className="bg-[#231557] text-white">
                Kendi Hızında (Baskısız)
              </option>
              <option value="auto" className="bg-[#231557] text-white">
                Tempo / Ritimle Geçiş
              </option>
            </select>
          </label>

          <label className="bg-[#180f3c]/80 rounded-xl px-3 py-2 flex flex-col gap-0.5 cursor-pointer focus-within:ring-2 focus-within:ring-[#24c9f7]">
            <span className="text-[11px] font-semibold text-white/55">Geçiş Hızı</span>
            <select
              value={speed}
              onChange={(e) => onSpeedChange(e.target.value as SpeedSetting)}
              disabled={flowMode === 'manual'}
              className="bg-transparent text-[13.5px] font-bold text-white outline-none w-full cursor-pointer disabled:opacity-45 min-h-[28px]"
            >
              <option value="slow" className="bg-[#231557] text-white">
                Rahat (8 sn)
              </option>
              <option value="normal" className="bg-[#231557] text-white">
                Normal (5.5 sn)
              </option>
              <option value="fast" className="bg-[#231557] text-white">
                Hızlı Refleks (3.5 sn)
              </option>
            </select>
          </label>

          <label className="bg-[#180f3c]/80 rounded-xl px-3 py-2 flex flex-col gap-0.5 cursor-pointer focus-within:ring-2 focus-within:ring-[#24c9f7]">
            <span className="text-[11px] font-semibold text-white/55">Kart Sayısı</span>
            <select
              value={cardCount}
              onChange={(e) => onCardCountChange(Number(e.target.value))}
              className="bg-transparent text-[13.5px] font-bold text-white outline-none w-full cursor-pointer min-h-[28px]"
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
            </select>
          </label>
        </div>

        {/* Custom cards trigger */}
        <div className="mt-3 flex items-center justify-center">
          <button
            type="button"
            onClick={onOpenCustomModal}
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#24c9f7] hover:text-[#6edeff] py-1.5 px-3 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24c9f7]"
          >
            <Plus className="w-4 h-4" />
            <span>
              Kendi Kelimeni veya Senaryonu Ekle
              {customCount > 0 ? ` (${customCount} kayıtlı)` : ''}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
