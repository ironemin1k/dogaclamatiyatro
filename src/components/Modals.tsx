import {
  Clapperboard,
  Download,
  Eye,
  Home,
  Mic,
  Radio,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PLAYER_THEMES } from '../data/gameData';
import type {
  GameMode,
  GenreItem,
  ModalType,
  PlayerCount,
  RecordingResult,
  ScenarioItem,
} from '../types/game';

interface ModalsProps {
  activeModal: ModalType;
  onClose: () => void;
  mode: GameMode;
  playerCount: PlayerCount;
  assignedRoles: string[];
  playerQuirks: string[];
  radioTopic: string;
  lastGenre: GenreItem | null;
  recording: RecordingResult | null;
  onPlayAgain: () => void;
  onReplayWithNewGenre: () => void;
  onReplaySameRadioTopic: () => void;
  // Custom cards
  customWords: string[];
  customScenarios: ScenarioItem[];
  onAddWord: (word: string) => void;
  onDeleteWord: (idx: number) => void;
  onAddScenario: (title: string, text: string) => void;
  onDeleteScenario: (idx: number) => void;
}

export function Modals({
  activeModal,
  onClose,
  mode,
  playerCount,
  assignedRoles,
  playerQuirks,
  radioTopic,
  lastGenre,
  recording,
  onPlayAgain,
  onReplayWithNewGenre,
  onReplaySameRadioTopic,
  customWords,
  customScenarios,
  onAddWord,
  onDeleteWord,
  onAddScenario,
  onDeleteScenario,
}: ModalsProps) {
  const [customType, setCustomType] = useState<'word' | 'scenario'>('word');
  const [wordInput, setWordInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [scenarioInput, setScenarioInput] = useState('');
  const [quirksRevealed, setQuirksRevealed] = useState(false);

  useEffect(() => {
    if (activeModal === 'summary') {
      setQuirksRevealed(false);
    }
  }, [activeModal]);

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
      const trimmedTitle = titleInput.trim() || 'Özel Durum';
      onAddScenario(trimmedTitle, trimmedText);
      setTitleInput('');
      setScenarioInput('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative w-full ${
          activeModal === 'summary'
            ? 'max-w-[440px] 2xl:max-w-[540px]'
            : 'max-w-[520px] 2xl:max-w-[620px]'
        } max-h-[88dvh] overflow-y-auto bg-[#161c28] border border-white/[0.12] rounded-3xl p-6 2xl:p-8 shadow-2xl animate-modal-reveal`}
        onClick={(e) => e.stopPropagation()}
      >
        {activeModal !== 'summary' && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="absolute right-4 top-4 w-10 h-10 rounded-xl bg-white/[0.07] hover:bg-white/[0.16] text-white/80 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727]"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* SUMMARY MODAL */}
        {activeModal === 'summary' && (
          <div className="flex flex-col items-center gap-4 text-center">
            {mode === 'sahne' && lastGenre && (
              <div className="inline-flex items-center gap-2 bg-[#f5b727]/15 border border-[#f5b727]/40 text-[#f5b727] px-3.5 py-1.5 rounded-full text-[14px] 2xl:text-[17px] font-extrabold">
                <span aria-hidden="true">{lastGenre.icon}</span>
                <span>{lastGenre.label}</span>
              </div>
            )}

            {mode === 'radyo' && radioTopic && (
              <div className="inline-flex items-center gap-2 bg-[#29c5f6]/15 border border-[#29c5f6]/40 text-[#29c5f6] px-4 py-1.5 rounded-2xl text-[13.5px] 2xl:text-[16px] font-bold">
                <Radio className="w-4 h-4 shrink-0" />
                <span>{radioTopic}</span>
              </div>
            )}

            {/* Gizli Dert Reveal Panel */}
            {mode === 'gizli' && playerCount > 1 && (
              <div className="w-full bg-[#0e121a] border border-white/[0.08] rounded-2xl p-4 text-left space-y-3">
                {!quirksRevealed ? (
                  <div className="text-center space-y-3">
                    <p className="text-[14px] 2xl:text-[16px] font-semibold text-white/80">
                      Önce birbirinizin gizli derdini tahmin edin!
                    </p>
                    <button
                      type="button"
                      onClick={() => setQuirksRevealed(true)}
                      className="w-full min-h-[46px] rounded-xl bg-[#29c5f6] hover:bg-[#57d3f9] text-[#041b26] font-extrabold text-[15px] inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Gizli Dertleri Açıkla</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {assignedRoles.map((role, idx) => {
                      const theme = PLAYER_THEMES[idx as 0 | 1 | 2 | 3];
                      return (
                        <div
                          key={`${role}-${idx}`}
                          className={`bg-[#161c28] border ${theme.borderTint} rounded-xl p-3`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md ${theme.badgeBg} ${theme.badgeText}`}
                            >
                              {idx + 1}. OYUNCU
                            </span>
                            <span className="text-[13.5px] font-bold text-white truncate">
                              {role}
                            </span>
                          </div>
                          <p className="text-[13px] text-white/85 leading-snug">
                            {playerQuirks[idx]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {recording && (
              <div className="w-full bg-[#0e121a] border border-white/[0.08] rounded-2xl p-3.5 text-left">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#f5b727]">
                    <Mic className="w-3.5 h-3.5" />
                    <span>Ses Kaydı</span>
                  </span>
                  <a
                    href={recording.url}
                    download={`laf-sende-kayit.${recording.ext}`}
                    className="inline-flex items-center gap-1 text-[12px] font-bold text-[#29c5f6] hover:text-[#6bd9fa]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>İndir</span>
                  </a>
                </div>
                <audio src={recording.url} controls playsInline className="w-full h-9" />
              </div>
            )}

            <div className="w-full flex flex-col gap-2.5 pt-1">
              {mode === 'sahne' && (
                <button
                  type="button"
                  onClick={onReplayWithNewGenre}
                  className="min-h-[56px] 2xl:min-h-[68px] w-full px-5 rounded-2xl bg-[#29c5f6] hover:bg-[#57d3f9] text-[#041b26] font-display text-[17px] 2xl:text-[21px] font-extrabold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
                >
                  <Clapperboard className="w-5 h-5 shrink-0" />
                  <span>Aynı Sahneyi Başka Janrayla Oyna</span>
                </button>
              )}

              {mode === 'radyo' && (
                <button
                  type="button"
                  onClick={onReplaySameRadioTopic}
                  className="min-h-[56px] 2xl:min-h-[68px] w-full px-5 rounded-2xl bg-[#29c5f6] hover:bg-[#57d3f9] text-[#041b26] font-display text-[17px] 2xl:text-[21px] font-extrabold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
                >
                  <Radio className="w-5 h-5 shrink-0" />
                  <span>Aynı Konuyu Yeni Spikerlerle Oyna</span>
                </button>
              )}

              <button
                type="button"
                onClick={onPlayAgain}
                className="min-h-[56px] 2xl:min-h-[68px] w-full px-5 rounded-2xl bg-[#f5b727] hover:bg-[#ffc642] text-[#1c1200] font-display text-[18px] 2xl:text-[22px] font-extrabold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
                <RotateCcw className="w-5 h-5 shrink-0" />
                <span>{mode === 'radyo' ? 'Yeni Yayın Konusu' : 'Yeni Sahne'}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[52px] 2xl:min-h-[64px] w-full px-5 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] text-white font-bold text-[16px] 2xl:text-[19px] inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727]"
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
                      ? 'bg-[#f5b727] text-[#1c1200]'
                      : 'bg-[#0e121a] text-white/70 hover:text-white'
                  }`}
                >
                  Kelime
                </button>
                <button
                  type="button"
                  onClick={() => setCustomType('scenario')}
                  className={`min-h-[42px] rounded-xl text-[13.5px] font-bold transition-colors ${
                    customType === 'scenario'
                      ? 'bg-[#f5b727] text-[#1c1200]'
                      : 'bg-[#0e121a] text-white/70 hover:text-white'
                  }`}
                >
                  Durum
                </button>
              </div>

              {customType === 'word' ? (
                <input
                  id="customWord"
                  type="text"
                  maxLength={45}
                  value={wordInput}
                  onChange={(e) => setWordInput(e.target.value)}
                  placeholder="Örn: küçük enişte, şemsiye"
                  className="w-full h-12 bg-[#0e121a] border border-white/[0.12] rounded-xl px-4 text-[15px] text-white placeholder:text-white/35 outline-none focus:border-[#29c5f6]"
                />
              ) : (
                <>
                  <input
                    id="customTitle"
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    placeholder="Başlık (Örn: Asansörde Komşu)"
                    className="w-full h-12 bg-[#0e121a] border border-white/[0.12] rounded-xl px-4 text-[15px] text-white placeholder:text-white/35 outline-none focus:border-[#29c5f6]"
                  />
                  <textarea
                    id="customScenario"
                    rows={3}
                    value={scenarioInput}
                    onChange={(e) => setScenarioInput(e.target.value)}
                    placeholder="Durumu kısaca yaz..."
                    className="w-full bg-[#0e121a] border border-white/[0.12] rounded-xl px-4 py-3 text-[15px] text-white placeholder:text-white/35 outline-none focus:border-[#29c5f6]"
                  />
                </>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-xl bg-[#f5b727] hover:bg-[#ffc642] text-[#1c1200] font-extrabold text-[15.5px] transition-colors"
              >
                Ekle
              </button>
            </form>

            {(customWords.length > 0 || customScenarios.length > 0) && (
              <div className="mt-5 pt-4 border-t border-white/[0.08] space-y-3">
                {customWords.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {customWords.map((w, i) => (
                      <span
                        key={`${w}-${i}`}
                        className="inline-flex items-center gap-1.5 bg-[#0e121a] px-3 py-1.5 rounded-xl text-[13px] font-semibold text-white"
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
                      <div
                        key={`${sc.title}-${i}`}
                        className="py-2 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-[13px] font-bold text-[#f5b727] truncate">
                            {sc.title}
                          </div>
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

        {/* HOW TO PLAY MODAL */}
        {activeModal === 'howto' && (
          <div>
            <h2 className="font-display text-[22px] font-extrabold text-white pr-10 mb-3">
              Nasıl Oynanır?
            </h2>
            <div className="space-y-3 text-[14.5px] leading-relaxed text-white/80">
              <p>
                <strong className="text-white">Karakter Rengi:</strong> Her oyuncunun sabit rengi vardır (1. Kehribar, 2. Turkuaz, 3. Mercan, 4. Zümrüt). Ekran kimin rengindeyse sıra ondadır.
              </p>
              <p>
                <strong className="text-[#f5b727]">Sahne & Janra:</strong> 1. perdede doğal oynarsınız. 2. perdede <em>Müge Anlı, Kurtlar Vadisi, Behzat Ç., Survivor, MasterChef</em> gibi bir evren gelir ve her oyuncuya o evrende birbirini tamamlayan ayrı bir rol düşer.
              </p>
              <p>
                <strong className="text-[#24d182]">Radyo Zaplama:</strong> Tek bir absürt konu verilir ve herkese çılgın bir spiker kimliği düşer (<em>Arap At Yarışı Spikeri, Diyanet Radyosu...</em>). İlk cümleden sonra sıra <strong>3–15 sn arası rastgele</strong> yanar; yanan spiker bir öncekinin <strong>kaldığı son kelimeden</strong> devam eder!
              </p>
              <p>
                <strong className="text-[#29c5f6]">Gizli Dert:</strong> Herkes sadece kendi gizli takıntısına bakar; sahne sonunda birbirinizin derdini tahmin edersiniz.
              </p>
              <p>
                <strong className="text-[#ff6b4a]">Yönetmen Krizi:</strong> Sahne doğal başlar, ortasında ani yönetmen komutları patlar.
              </p>
              <p className="text-[12.5px] text-white/45 pt-1">
                Tuşlar: Boşluk / → sonraki · ← önceki · D durum · P duraklat · M ses · Esc bitir
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
