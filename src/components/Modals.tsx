import { Clapperboard, Download, Home, Mic, RotateCcw, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { TIPS } from '../data/gameData';
import type {
  GameMode,
  GenreItem,
  ModalType,
  RecordingResult,
  ScenarioItem,
} from '../types/game';

interface ModalsProps {
  activeModal: ModalType;
  onClose: () => void;
  // Summary
  mode: GameMode;
  lastGenre: GenreItem | null;
  recording: RecordingResult | null;
  onPlayAgain: () => void;
  onReplayWithNewGenre: () => void;
  // Custom cards
  customWords: string[];
  customScenarios: ScenarioItem[];
  onAddWord: (word: string) => void;
  onDeleteWord: (idx: number) => void;
  onAddScenario: (role: string, text: string) => void;
  onDeleteScenario: (idx: number) => void;
}

export function Modals({
  activeModal,
  onClose,
  mode,
  lastGenre,
  recording,
  onPlayAgain,
  onReplayWithNewGenre,
  customWords,
  customScenarios,
  onAddWord,
  onDeleteWord,
  onAddScenario,
  onDeleteScenario,
}: ModalsProps) {
  const [customType, setCustomType] = useState<'word' | 'scenario'>('word');
  const [wordInput, setWordInput] = useState('');
  const [roleInput, setRoleInput] = useState('');
  const [scenarioInput, setScenarioInput] = useState('');

  if (activeModal === 'none') return null;

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (customType === 'word') {
      const trimmed = wordInput.trim();
      if (!trimmed) return;
      onAddWord(trimmed);
      setWordInput('');
    } else {
      const trimmedText = scenarioInput.trim();
      if (!trimmedText) return;
      const trimmedRole = roleInput.trim() || 'Özel Senaryo';
      onAddScenario(trimmedRole, trimmedText);
      setRoleInput('');
      setScenarioInput('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-[#0e0728]/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full ${
          activeModal === 'summary' ? 'max-w-[420px] 2xl:max-w-[500px]' : 'max-w-[540px] 2xl:max-w-[640px]'
        } max-h-[88dvh] overflow-y-auto bg-[#261959] border border-white/[0.12] rounded-3xl p-6 2xl:p-8 shadow-2xl animate-modal-reveal`}
        onClick={(e) => e.stopPropagation()}
      >
        {activeModal !== 'summary' && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="absolute right-4 top-4 w-10 h-10 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/80 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* SUMMARY MODAL: ZERO fluff — just replay / new scene / main menu */}
        {activeModal === 'summary' && (
          <div className="flex flex-col items-center gap-4 text-center">
            {lastGenre && mode === 'janra' && (
              <div className="inline-flex items-center gap-2 bg-[#ff8f24]/20 border border-[#ff8f24]/50 text-[#ffd426] px-3.5 py-1.5 rounded-full text-[14px] 2xl:text-[17px] font-extrabold">
                <span aria-hidden="true">{lastGenre.icon}</span>
                <span>{lastGenre.label}</span>
              </div>
            )}

            {recording && (
              <div className="w-full bg-[#160d38] rounded-2xl p-3.5 text-left">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#ffd426]">
                    <Mic className="w-3.5 h-3.5" />
                    <span>Kayıt</span>
                  </span>
                  <a
                    href={recording.url}
                    download={`laf-sende-kayit.${recording.ext}`}
                    className="inline-flex items-center gap-1 text-[12px] font-bold text-[#24c9f7] hover:text-[#6edeff]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>İndir</span>
                  </a>
                </div>
                <audio src={recording.url} controls playsInline className="w-full h-9" />
              </div>
            )}

            <div className="w-full flex flex-col gap-2.5 pt-1">
              {mode === 'janra' && (
                <button
                  type="button"
                  onClick={onReplayWithNewGenre}
                  className="min-h-[56px] 2xl:min-h-[68px] w-full px-5 rounded-2xl bg-[#24c9f7] hover:bg-[#5cd8fb] text-[#05202b] font-display text-[17px] 2xl:text-[21px] font-extrabold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
                >
                  <Clapperboard className="w-5 h-5 shrink-0" />
                  <span>Aynı Sahneyi Farklı Janrayla Oyna</span>
                </button>
              )}

              <button
                type="button"
                onClick={onPlayAgain}
                className="min-h-[56px] 2xl:min-h-[68px] w-full px-5 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-display text-[18px] 2xl:text-[22px] font-extrabold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                <RotateCcw className="w-5 h-5 shrink-0" />
                <span>Yeni Sahne</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[52px] 2xl:min-h-[64px] w-full px-5 rounded-2xl bg-white/[0.1] hover:bg-white/[0.18] text-white font-bold text-[16px] 2xl:text-[19px] inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
              >
                <Home className="w-4 h-4 shrink-0" />
                <span>Ana Menü</span>
              </button>
            </div>
          </div>
        )}

        {/* CUSTOM CARD MODAL */}
        {activeModal === 'custom' && (
          <div>
            <h2 className="font-display text-[22px] font-extrabold text-white pr-10 mb-4">
              Kendi Kartını Ekle
            </h2>

            <form onSubmit={handleSaveCustom} className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCustomType('word')}
                  className={`min-h-[42px] rounded-xl text-[13.5px] font-bold transition-colors ${
                    customType === 'word'
                      ? 'bg-[#ffd426] text-[#24145c]'
                      : 'bg-[#160e39] text-white/70 hover:text-white'
                  }`}
                >
                  Kelime / İfade
                </button>
                <button
                  type="button"
                  onClick={() => setCustomType('scenario')}
                  className={`min-h-[42px] rounded-xl text-[13.5px] font-bold transition-colors ${
                    customType === 'scenario'
                      ? 'bg-[#ffd426] text-[#24145c]'
                      : 'bg-[#160e39] text-white/70 hover:text-white'
                  }`}
                >
                  Senaryo
                </button>
              </div>

              {customType === 'word' ? (
                <input
                  id="customWord"
                  type="text"
                  maxLength={45}
                  value={wordInput}
                  onChange={(e) => setWordInput(e.target.value)}
                  placeholder="Örn: bi dakka dur"
                  className="w-full h-12 bg-[#160e39] border border-white/[0.14] rounded-xl px-4 text-[15px] text-white placeholder:text-white/35 outline-none focus:border-[#24c9f7]"
                />
              ) : (
                <>
                  <input
                    id="customRole"
                    type="text"
                    value={roleInput}
                    onChange={(e) => setRoleInput(e.target.value)}
                    placeholder="Başlık (Örn: Asansörde Komşu)"
                    className="w-full h-12 bg-[#160e39] border border-white/[0.14] rounded-xl px-4 text-[15px] text-white placeholder:text-white/35 outline-none focus:border-[#24c9f7]"
                  />
                  <textarea
                    id="customScenario"
                    rows={3}
                    value={scenarioInput}
                    onChange={(e) => setScenarioInput(e.target.value)}
                    placeholder="Durumu kısaca yaz..."
                    className="w-full bg-[#160e39] border border-white/[0.14] rounded-xl px-4 py-3 text-[15px] text-white placeholder:text-white/35 outline-none focus:border-[#24c9f7]"
                  />
                </>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-extrabold text-[15.5px] transition-colors"
              >
                Ekle
              </button>
            </form>

            {(customWords.length > 0 || customScenarios.length > 0) && (
              <div className="mt-5 pt-4 border-t border-white/[0.1] space-y-3">
                {customWords.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {customWords.map((w, i) => (
                      <span
                        key={`${w}-${i}`}
                        className="inline-flex items-center gap-1.5 bg-[#160e39] px-3 py-1.5 rounded-xl text-[13px] font-semibold text-white"
                      >
                        <span>{w}</span>
                        <button
                          type="button"
                          onClick={() => onDeleteWord(i)}
                          aria-label="Sil"
                          className="text-white/45 hover:text-[#ff5475]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {customScenarios.length > 0 && (
                  <div className="divide-y divide-white/[0.08]">
                    {customScenarios.map((sc, i) => (
                      <div key={`${sc.role}-${i}`} className="py-2 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[13px] font-bold text-[#ffd426] truncate">{sc.role}</div>
                          <div className="text-[12.5px] text-white/65 truncate">{sc.text}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteScenario(i)}
                          aria-label="Sil"
                          className="p-2 text-white/45 hover:text-[#ff5475] shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TIPS MODAL */}
        {activeModal === 'tips' && (
          <div>
            <h2 className="font-display text-[22px] font-extrabold text-white pr-10 mb-3">
              İpuçları
            </h2>
            <div className="divide-y divide-white/[0.08]">
              {TIPS.map((tip) => (
                <div key={tip.title} className="py-3 first:pt-1">
                  <h3 className="text-[14.5px] font-bold text-[#ffd426] mb-0.5">{tip.title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-white/75">{tip.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HOW TO PLAY MODAL */}
        {activeModal === 'howto' && (
          <div>
            <h2 className="font-display text-[22px] font-extrabold text-white pr-10 mb-3">
              Nasıl Oynanır?
            </h2>
            <div className="space-y-3 text-[14px] leading-relaxed text-white/80">
              <p>Kişi sayısını (1–4), modu ve desteyi seçip <strong className="text-white">BAŞLA</strong>’ya bas.</p>
              <p>Önce durumu ve rolleri oku. Hazır olunca <strong className="text-white">Anladım</strong>’a bas; ekranda sadece sıra ve tek kelime kalır.</p>
              <p><strong className="text-[#ffd426]">Janra:</strong> Aynı sahne ve kelimeleri Aşiret Dizisi, Anime, Yeşilçam gibi farklı türlerde tekrar oynarsın.</p>
              <p className="text-[12.5px] text-white/55 pt-1">
                Tuşlar: Boşluk / → sonraki · ← önceki · P duraklat · M ses · Esc bitir
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
