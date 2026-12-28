import { Clapperboard, Download, Mic, RotateCcw, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { CARD_COLORS, CARD_COLOR_CLASSES, TIPS } from '../data/gameData';
import type {
  EmotionItem,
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
  summaryTitle: string;
  summaryEarlyExit: boolean;
  summaryItems: (string | EmotionItem)[];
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
  summaryTitle,
  summaryEarlyExit,
  summaryItems,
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
      const trimmedRole = roleInput.trim() || '🎭 Özel Senaryo';
      onAddScenario(trimmedRole, trimmedText);
      setRoleInput('');
      setScenarioInput('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-[#0e0728]/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-[580px] 2xl:max-w-[700px] max-h-[88dvh] overflow-y-auto bg-[#2a1c63] border border-white/[0.14] rounded-3xl p-5 sm:p-6 2xl:p-8 shadow-2xl animate-modal-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="absolute right-4 top-4 w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/80 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* SUMMARY MODAL */}
        {activeModal === 'summary' && (
          <div>
            <h2 className="font-display text-[24px] 2xl:text-[30px] font-extrabold text-white pr-10">
              {summaryTitle}
            </h2>
            {lastGenre && mode === 'janra' && (
              <div className="inline-flex items-center gap-1.5 mt-2 bg-[#ff8f24]/20 border border-[#ff8f24]/50 text-[#ffd426] px-3 py-1 rounded-xl text-[13px] font-bold">
                <span>{lastGenre.icon}</span>
                <span>Son Janra: {lastGenre.label}</span>
              </div>
            )}
            <p className="text-[14.5px] 2xl:text-[17px] leading-relaxed text-white/75 mt-2.5 mb-4">
              {summaryEarlyExit
                ? 'İstediğin an durmak da oyunun bir parçası. Hazır olduğunda yeni kartlarla tekrar sahneye çıkabilirsin.'
                : 'Günlük konuşma dilinde, kendini kasmadan turu tamamladın. Her tekrar akıcılığını ve doğaçlama refleksini güçlendirir.'}
            </p>

            {recording && (
              <div className="bg-[#170e3b] rounded-2xl p-4 mb-4">
                <div className="flex items-center gap-2 text-[13.5px] font-bold text-[#ffd426] mb-2.5">
                  <Mic className="w-4 h-4" />
                  <span>Kendi Ses Kaydını Dinle</span>
                </div>
                <audio
                  src={recording.url}
                  controls
                  playsInline
                  className="w-full h-10"
                />
                <a
                  href={recording.url}
                  download={`laf-sende-kayit.${recording.ext}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#24c9f7] hover:text-[#6edeff] mt-3"
                >
                  <Download className="w-4 h-4" />
                  <span>Ses Kaydını İndir (.{recording.ext})</span>
                </a>
              </div>
            )}

            {summaryItems.length > 0 && (
              <div className="mb-5">
                <div className="text-[12px] 2xl:text-[14px] font-bold text-white/55 mb-2">
                  Bu turdaki kartlar:
                </div>
                <div className="flex flex-wrap gap-1.5 2xl:gap-2">
                  {summaryItems.map((item, idx) => {
                    const text = typeof item === 'string' ? item : item.label;
                    const color = CARD_COLORS[idx % CARD_COLORS.length];
                    return (
                      <span
                        key={`${text}-${idx}`}
                        className={`text-[12.5px] 2xl:text-[15px] font-bold px-2.5 py-1 rounded-lg ${CARD_COLOR_CLASSES[color]}`}
                      >
                        {text}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              {mode === 'janra' && (
                <button
                  type="button"
                  onClick={onReplayWithNewGenre}
                  className="min-h-[52px] w-full px-5 rounded-xl bg-[#24c9f7] hover:bg-[#5cd8fb] text-[#05202b] font-extrabold text-[15.5px] 2xl:text-[18px] inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
                >
                  <Clapperboard className="w-5 h-5" />
                  <span>Aynı Sahneyi Başka Janrayla Tekrar Oyna!</span>
                </button>
              )}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={onPlayAgain}
                  className="min-h-[50px] flex-1 px-5 rounded-xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-extrabold text-[15px] 2xl:text-[17px] inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Yeni Sahne & Kartlar</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[50px] flex-1 px-5 rounded-xl bg-white/[0.1] hover:bg-white/[0.16] text-white font-bold text-[15px] 2xl:text-[17px] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
                >
                  Ana Ekrana Dön
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CUSTOM CARD MODAL */}
        {activeModal === 'custom' && (
          <div>
            <h2 className="font-display text-[23px] 2xl:text-[28px] font-extrabold text-white pr-10">
              Kendi Kartını Ekle
            </h2>
            <p className="text-[14px] 2xl:text-[16px] leading-relaxed text-white/70 mt-1.5 mb-5">
              Pratik yapmak istediğin günlük kalıpları veya bir tiyatro senaryosunu ekle. Cihazına otomatik kaydedilir.
            </p>

            <form onSubmit={handleSaveCustom} className="space-y-4">
              <div>
                <label
                  htmlFor="customType"
                  className="block text-[13px] font-bold text-white/85 mb-1.5"
                >
                  Ne Eklemek İstiyorsun?
                </label>
                <select
                  id="customType"
                  value={customType}
                  onChange={(e) => setCustomType(e.target.value as 'word' | 'scenario')}
                  className="w-full h-11 bg-[#160e39] border border-white/[0.14] rounded-xl px-3.5 text-[14px] font-semibold text-white outline-none focus:border-[#24c9f7]"
                >
                  <option value="word">Günlük Konuşma İfadesi / Kelimesi</option>
                  <option value="scenario">Doğaçlama Tiyatro Senaryosu</option>
                </select>
              </div>

              {customType === 'word' ? (
                <div>
                  <label
                    htmlFor="customWord"
                    className="block text-[13px] font-bold text-white/85 mb-1.5"
                  >
                    İfade / Kalıp (Örn: “bi dakka dur”, “harbi diyorum”)
                  </label>
                  <input
                    id="customWord"
                    type="text"
                    maxLength={45}
                    value={wordInput}
                    onChange={(e) => setWordInput(e.target.value)}
                    placeholder="Günlük konuşma dilinde yaz..."
                    className="w-full h-11 bg-[#160e39] border border-white/[0.14] rounded-xl px-3.5 text-[14px] text-white placeholder:text-white/40 outline-none focus:border-[#24c9f7]"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="customRole"
                      className="block text-[13px] font-bold text-white/85 mb-1.5"
                    >
                      Rol / Ortam Başlığı
                    </label>
                    <input
                      id="customRole"
                      type="text"
                      value={roleInput}
                      onChange={(e) => setRoleInput(e.target.value)}
                      placeholder="Örn: Apartman Yöneticisiyle Karşılaşma"
                      className="w-full h-11 bg-[#160e39] border border-white/[0.14] rounded-xl px-3.5 text-[14px] text-white placeholder:text-white/40 outline-none focus:border-[#24c9f7]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="customScenario"
                      className="block text-[13px] font-bold text-white/85 mb-1.5"
                    >
                      Olay / Senaryo
                    </label>
                    <textarea
                      id="customScenario"
                      rows={3}
                      value={scenarioInput}
                      onChange={(e) => setScenarioInput(e.target.value)}
                      placeholder="Örn: Asansörde komşunla denk geldin, aidat zammını kırmadan konuşman lazım."
                      className="w-full bg-[#160e39] border border-white/[0.14] rounded-xl px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/40 outline-none focus:border-[#24c9f7]"
                    />
                  </div>
                </>
              )}

              <div className="flex gap-2.5 pt-1">
                <button
                  type="submit"
                  className="min-h-[46px] flex-1 rounded-xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-extrabold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
                >
                  Kaydet
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[46px] px-5 rounded-xl bg-white/[0.1] hover:bg-white/[0.16] text-white font-bold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
                >
                  Kapat
                </button>
              </div>
            </form>

            {(customWords.length > 0 || customScenarios.length > 0) && (
              <div className="mt-6 pt-5 border-t border-white/[0.1] space-y-4">
                {customWords.length > 0 && (
                  <div>
                    <div className="text-[12.5px] font-bold text-white/60 mb-2">
                      Eklediğin İfadeler ({customWords.length})
                    </div>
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
                            aria-label={`${w} ifadesini sil`}
                            className="text-white/45 hover:text-[#ff5475] transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {customScenarios.length > 0 && (
                  <div>
                    <div className="text-[12.5px] font-bold text-white/60 mb-2">
                      Eklediğin Senaryolar ({customScenarios.length})
                    </div>
                    <div className="divide-y divide-white/[0.08]">
                      {customScenarios.map((sc, i) => (
                        <div key={`${sc.role}-${i}`} className="py-2.5 flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-[13px] font-bold text-[#ffd426]">{sc.role}</div>
                            <div className="text-[13px] text-white/75 leading-snug">{sc.text}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteScenario(i)}
                            aria-label="Senaryoyu sil"
                            className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-white/45 hover:text-[#ff5475] hover:bg-white/[0.06] shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TIPS MODAL */}
        {activeModal === 'tips' && (
          <div>
            <h2 className="font-display text-[23px] 2xl:text-[28px] font-extrabold text-white pr-10 mb-4">
              Doğaçlama & Akıcılık İçin 5 Altın Kural
            </h2>
            <div className="divide-y divide-white/[0.08]">
              {TIPS.map((tip) => (
                <div key={tip.title} className="py-3.5 first:pt-1">
                  <h3 className="text-[15px] 2xl:text-[18px] font-bold text-[#ffd426] mb-1">
                    {tip.title}
                  </h3>
                  <p className="text-[14px] 2xl:text-[16px] leading-relaxed text-white/80">
                    {tip.body}
                  </p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[48px] mt-5 rounded-xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-extrabold text-[15px] 2xl:text-[17px] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
            >
              Anladım, Sahneye!
            </button>
          </div>
        )}

        {/* HOW TO PLAY MODAL */}
        {activeModal === 'howto' && (
          <div>
            <h2 className="font-display text-[23px] 2xl:text-[28px] font-extrabold text-white pr-10 mb-3">
              Nasıl Oynanır?
            </h2>
            <div className="space-y-3.5 text-[14.5px] 2xl:text-[17px] leading-relaxed text-white/80 mb-6">
              <p>
                <strong className="text-white">Önce Oku, Sonra Oyna:</strong> Başlaya bastığında önce durumu, rolleri ve ortamı anlatan ayrı bir Hazırlık ekranı gelir. Okuyup anladıktan sonra <em>"Anladım, Başlayalım"</em>a basınca kelime/duygu kartları açılır.
              </p>
              <p>
                <strong className="text-white">Gerçek Ortam Sesleri:</strong> Tüm arka plan sesleri Sonniss GDC ve Internet Archive arşivinden alınmış gerçek saha kayıtlarıdır (hiçbir sentetik ses kullanılmaz).
              </p>
              <div>
                <strong className="text-white block mb-1.5">Oyun Modları:</strong>
                <ul className="space-y-1.5 pl-4 list-disc marker:text-[#ffd426]">
                  <li>
                    <strong className="text-white">Doğaçlama:</strong> Duruma ve rollere göre günlük ifadeleri kullanarak canlandırırsın.
                  </li>
                  <li>
                    <strong className="text-white">Janra Tekrarı:</strong> Önce normal oynarsın. Sonra AYNI sahne, AYNI roller ve AYNI kelimelerle <em>Aşiret Dizisi, Anime, Yeşilçam, Korku</em> gibi 18 farklı film janrasında tekrar oynarsın!
                  </li>
                  <li>
                    <strong className="text-white">Roller & Görev:</strong> 1–4 oyuncunun her birine ayrı rol ve gizli/oyunbaz bir görev atanır.
                  </li>
                  <li>
                    <strong className="text-white">Kelime Köprüsü:</strong> Renkli kartları sırayla tek bir akıcı konuşmada birbirine bağlarsın.
                  </li>
                  <li>
                    <strong className="text-white">Duygu Çarkı:</strong> Aynı durumu 28 farklı duygu ve ses tonuyla değiştirerek seslendirirsin.
                  </li>
                </ul>
              </div>
              <p className="text-[13.5px] 2xl:text-[15.5px] text-white/65">
                Bilgisayar & TV kumanda kısayolları: Boşluk / Sağ ok sonraki kart, Sol ok önceki kart, P duraklat, M sesi aç/kapat, Esc / Geri bitir.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[48px] rounded-xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-extrabold text-[15px] 2xl:text-[17px] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
            >
              Haydi Başlayalım
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
