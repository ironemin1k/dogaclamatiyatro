import { Heart, Pause, Play, Search, Volume2, VolumeX } from 'lucide-react';
import { useMemo } from 'react';
import { BEATS } from '../data/gameData';
import type { BeatItem } from '../types/game';

interface BeatPanelProps {
  selectedBeatId: string;
  onSelectBeat: (id: string) => void;
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
  favFilter: boolean;
  onToggleFavFilter: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isPreviewPlaying: boolean;
  onTogglePreview: () => void;
  volume: number;
  onVolumeChange: (val: number) => void;
}

export function BeatPanel({
  selectedBeatId,
  onSelectBeat,
  favorites,
  onToggleFavorite,
  favFilter,
  onToggleFavFilter,
  searchQuery,
  onSearchChange,
  isPreviewPlaying,
  onTogglePreview,
  volume,
  onVolumeChange,
}: BeatPanelProps) {
  const filteredBeats = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BEATS.filter((b) => {
      if (favFilter && !favorites.has(b.id)) return false;
      if (!q) return true;
      return b.name.toLowerCase().includes(q) || b.desc.toLowerCase().includes(q);
    });
  }, [searchQuery, favFilter, favorites]);

  const selectedBeat: BeatItem =
    BEATS.find((b) => b.id === selectedBeatId) ?? BEATS[0];

  const isSilent = selectedBeat.type === 'silent' || selectedBeat.bpm === 0;

  return (
    <section className="flex flex-col h-full min-w-0">
      <div className="flex items-center justify-between mb-3 px-0.5">
        <h2 className="font-display text-[16px] font-bold text-white/95">
          1. Ortamını ve Temponu Seç
        </h2>
        <span className="text-[12.5px] text-white/55 tabular-nums">
          {BEATS.length} seçenek
        </span>
      </div>

      <div className="flex-1 flex flex-col bg-[#2b1d63]/75 backdrop-blur-md border border-white/[0.09] rounded-3xl p-4 sm:p-5 shadow-[0_18px_40px_rgba(12,6,38,0.32)]">
        {/* Search & Favorites */}
        <div className="flex items-center gap-2 mb-3.5">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-white/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Ortam veya tempo ara..."
              aria-label="Ortam veya tempo ara"
              className="w-full h-11 bg-[#180f3c]/75 border border-white/[0.1] rounded-xl pl-10 pr-3 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#24c9f7]/70 transition-colors"
            />
          </div>
          <button
            type="button"
            onClick={onToggleFavFilter}
            className={`h-11 px-3.5 rounded-xl border text-[13px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426] ${
              favFilter
                ? 'bg-[#ff5475]/20 border-[#ff5475]/60 text-white'
                : 'bg-[#180f3c]/75 border-white/[0.1] text-white/75 hover:text-white hover:border-white/25'
            }`}
          >
            <Heart
              className="w-4 h-4 shrink-0"
              fill={favFilter ? 'currentColor' : 'none'}
            />
            <span>Favoriler</span>
          </button>
        </div>

        {/* Beat list */}
        <div className="flex-1 overflow-y-auto pr-1 mb-4 max-h-[280px] lg:max-h-[300px] divide-y divide-white/[0.06]">
          {filteredBeats.length === 0 ? (
            <div className="py-10 text-center text-[14px] text-white/55">
              Eşleşen ortam bulunamadı.
            </div>
          ) : (
            filteredBeats.map((beat) => {
              const selected = beat.id === selectedBeatId;
              const faved = favorites.has(beat.id);
              return (
                <div
                  key={beat.id}
                  onClick={() => onSelectBeat(beat.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectBeat(beat.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`group flex items-center gap-3 px-2.5 py-2.5 my-1 first:mt-0 last:mb-0 rounded-2xl cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426] ${
                    selected
                      ? 'bg-[#ffd426]/[0.14] ring-1 ring-[#ffd426]/60'
                      : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center text-[20px] shrink-0 transition-colors ${
                      selected ? 'bg-[#ffd426]/20' : 'bg-[#1a1140]'
                    }`}
                    aria-hidden="true"
                  >
                    {beat.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[14.5px] font-bold text-white truncate">
                      {beat.name}
                    </div>
                    <div className="text-[12.5px] text-white/60 truncate tabular-nums">
                      {beat.bpm > 0 ? `${beat.bpm} BPM` : 'Sessiz'} · {beat.desc}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(beat.id);
                    }}
                    aria-label={faved ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                    className={`min-w-[44px] min-h-[44px] -mr-1.5 flex items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426] ${
                      faved
                        ? 'text-[#ff5475]'
                        : 'text-white/35 hover:text-white/80'
                    }`}
                  >
                    <Heart
                      className="w-[18px] h-[18px]"
                      fill={faved ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Mini Player */}
        <div className="mt-auto bg-[#1b1143] rounded-2xl p-4">
          <div className="flex items-center justify-between gap-2 text-[11.5px] font-bold tracking-wide mb-2.5">
            <span className="text-[#ffd426]">Seçili Ortam Sesi</span>
            <span className="text-white/60 tabular-nums">
              {isSilent ? 'Sessiz Sayaç' : `${selectedBeat.bpm} BPM · Fon Ritmi`}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onTogglePreview}
              disabled={isSilent}
              aria-label={isPreviewPlaying ? 'Önizlemeyi duraklat' : 'Ortam sesini dinle'}
              className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24c9f7] ${
                isSilent
                  ? 'bg-white/10 text-white/35 cursor-not-allowed'
                  : 'bg-[#fff3c4] text-[#24145c] hover:scale-105 active:scale-95 cursor-pointer'
              }`}
            >
              {isPreviewPlaying && !isSilent ? (
                <Pause className="w-5 h-5" fill="currentColor" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-bold text-white truncate">
                {selectedBeat.name}
              </div>
              <div className="flex items-center gap-2.5 mt-1.5">
                {volume === 0 || isSilent ? (
                  <VolumeX className="w-4 h-4 text-white/45 shrink-0" />
                ) : (
                  <Volume2 className="w-4 h-4 text-white/65 shrink-0" />
                )}
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={volume}
                  onChange={(e) => onVolumeChange(Number(e.target.value))}
                  disabled={isSilent}
                  aria-label="Ortam sesi düzeyi"
                  className="stage-slider w-full disabled:opacity-40"
                />
                <span className="text-[12px] font-semibold text-white/60 tabular-nums w-9 text-right shrink-0">
                  {Math.round(volume * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
