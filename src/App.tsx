import {
  HelpCircle,
  Mic,
  MicOff,
  Play,
  Plus,
  Users,
  Wind,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { audioEngine } from './audio/audioEngine';
import { micRecorder } from './audio/micRecorder';
import { BeatPanel } from './components/BeatPanel';
import { DeckPanel } from './components/DeckPanel';
import { Modals } from './components/Modals';
import { Sidebar } from './components/Sidebar';
import { StageOverlay } from './components/StageOverlay';
import { Toast } from './components/Toast';
import {
  BEATS,
  BREATH_PHRASES,
  DECKS,
  EMOTIONS,
  getStepDurationMs,
  PRAISE_TITLES,
  shuffleArray,
} from './data/gameData';
import type {
  DeckItem,
  EmotionItem,
  FlowMode,
  GameMode,
  ModalType,
  RecordingResult,
  ScenarioItem,
  SpeedSetting,
  StagePhase,
  ToastMessage,
} from './types/game';

function readStorageJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  // Setup preferences
  const [mode, setMode] = useState<GameMode>('senaryo');
  const [multiplayer, setMultiplayer] = useState(false);
  const [deckIndex, setDeckIndex] = useState(0);
  const [selectedBeatId, setSelectedBeatId] = useState('lofi');
  const [volume, setVolume] = useState(0.4);
  const [flowMode, setFlowMode] = useState<FlowMode>('auto');
  const [speed, setSpeed] = useState<SpeedSetting>('normal');
  const [cardCount, setCardCount] = useState(6);
  const [recEnabled, setRecEnabled] = useState(false);
  const [favFilter, setFavFilter] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [previewSeed, setPreviewSeed] = useState(0);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);

  // Persisted user collections
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    const saved = readStorageJson<string[]>('ls_favs', ['lofi', 'metronome']);
    return new Set(Array.isArray(saved) ? saved : ['lofi', 'metronome']);
  });

  const [customWords, setCustomWords] = useState<string[]>(() => {
    const saved = readStorageJson<string[]>('ls_custom_words', []);
    return Array.isArray(saved) ? saved : [];
  });

  const [customScenarios, setCustomScenarios] = useState<ScenarioItem[]>(() => {
    const saved = readStorageJson<ScenarioItem[]>('ls_custom_scenarios', []);
    return Array.isArray(saved) ? saved : [];
  });

  // UI overlays & notifications
  const [activeModal, setActiveModal] = useState<ModalType>('none');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Active stage state machine
  const [phase, setPhase] = useState<StagePhase>('SETUP');
  const [countdown, setCountdown] = useState(3);
  const [stageItems, setStageItems] = useState<(string | EmotionItem)[]>([]);
  const [stageScenario, setStageScenario] = useState<ScenarioItem | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [stepElapsedMs, setStepElapsedMs] = useState(0);
  const [isRecordingLive, setIsRecordingLive] = useState(false);
  const [micLevel, setMicLevel] = useState(0);

  // Round summary
  const [summaryTitle, setSummaryTitle] = useState('Harika Aktı!');
  const [summaryEarlyExit, setSummaryEarlyExit] = useState(false);
  const [recordingResult, setRecordingResult] = useState<RecordingResult | null>(null);

  const showToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'info') => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), text, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 4500);
    },
    []
  );

  // Subscribe to audio engine play status & clean up on unmount
  useEffect(() => {
    const unsub = audioEngine.subscribe(setIsPreviewPlaying);
    audioEngine.setVolume(volume);
    return () => {
      unsub();
      audioEngine.stop();
      micRecorder.revokeLastUrl();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist user collections to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem('ls_favs', JSON.stringify([...favorites]));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem('ls_custom_words', JSON.stringify(customWords));
    } catch {
      // Ignore storage quota errors
    }
  }, [customWords]);

  useEffect(() => {
    try {
      window.localStorage.setItem('ls_custom_scenarios', JSON.stringify(customScenarios));
    } catch {
      // Ignore storage quota errors
    }
  }, [customScenarios]);

  const currentDeck: DeckItem = useMemo(() => {
    const base = DECKS[deckIndex] ?? DECKS[0];
    return {
      ...base,
      words: [...customWords, ...base.words],
      scenarios: [...customScenarios, ...base.scenarios],
    };
  }, [deckIndex, customWords, customScenarios]);

  const stepDurationMs = useMemo(() => getStepDurationMs(speed), [speed]);

  const handleSelectBeat = useCallback((id: string) => {
    setSelectedBeatId(id);
    if (audioEngine.getIsPlaying()) {
      const target = BEATS.find((b) => b.id === id);
      audioEngine.start(target);
    }
  }, []);

  const handleToggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleVolumeChange = useCallback((val: number) => {
    setVolume(val);
    audioEngine.setVolume(val);
  }, []);

  const handleTogglePreview = useCallback(() => {
    if (audioEngine.getIsPlaying()) {
      audioEngine.stop();
    } else {
      const beat = BEATS.find((b) => b.id === selectedBeatId);
      audioEngine.start(beat);
    }
  }, [selectedBeatId]);

  const handleToggleRecPref = useCallback(async () => {
    if (!recEnabled) {
      const access = await micRecorder.requestAccess();
      if (!access.ok) {
        showToast(
          access.error ?? 'Mikrofon izni alınamadı.',
          'warning'
        );
        return;
      }
      setRecEnabled(true);
      showToast('Ses kaydı hazır. Sahneye çıktığında kayıt başlayacak.', 'success');
    } else {
      setRecEnabled(false);
    }
  }, [recEnabled, showToast]);

  const handleResetDefaults = useCallback(() => {
    setMode('senaryo');
    setMultiplayer(false);
    setDeckIndex(0);
    setFlowMode('auto');
    setSpeed('normal');
    setCardCount(6);
    setPreviewSeed((s) => s + 1);
    showToast('Varsayılan ayarlara dönüldü.', 'info');
  }, [showToast]);

  const finishStage = useCallback(async (earlyExit: boolean) => {
    audioEngine.stop();
    setPhase('SUMMARY');
    setIsRecordingLive(false);
    setMicLevel(0);

    const rec = await micRecorder.stopRecording();
    setRecordingResult(rec);

    setSummaryEarlyExit(earlyExit);
    setSummaryTitle(
      earlyExit ? 'Güzel bir ısınma oldu!' : shuffleArray(PRAISE_TITLES)[0]
    );
    setActiveModal('summary');
  }, []);

  const startStage = useCallback(async () => {
    audioEngine.ensureCtx();
    setActiveModal('none');
    setRecordingResult(null);

    const pickedScenario = shuffleArray(currentDeck.scenarios)[0];
    setStageScenario(pickedScenario);

    if (mode === 'senaryo' || mode === 'kopru') {
      setStageItems(shuffleArray(currentDeck.words).slice(0, cardCount));
    } else if (mode === 'duygu') {
      setStageItems(shuffleArray(EMOTIONS).slice(0, cardCount));
    } else {
      setStageItems(shuffleArray(BREATH_PHRASES).slice(0, cardCount));
    }

    setStepIndex(0);
    setStepElapsedMs(0);
    setCountdown(3);
    setPhase('COUNTDOWN');

    const beat = BEATS.find((b) => b.id === selectedBeatId);
    audioEngine.start(beat);
    audioEngine.playCue();

    if (recEnabled) {
      const started = await micRecorder.startRecording(setMicLevel);
      if (started.ok) {
        setIsRecordingLive(true);
      } else {
        setIsRecordingLive(false);
        showToast(started.error ?? 'Ses kaydı başlatılamadı.', 'warning');
      }
    } else {
      setIsRecordingLive(false);
    }
  }, [currentDeck, mode, cardCount, selectedBeatId, recEnabled, showToast]);

  // Countdown timer effect
  useEffect(() => {
    if (phase !== 'COUNTDOWN') return;
    const timer = window.setTimeout(() => {
      if (countdown > 1) {
        setCountdown((c) => c - 1);
        audioEngine.playCue();
      } else {
        setPhase('PLAYING');
        setStepElapsedMs(0);
      }
    }, 950);
    return () => window.clearTimeout(timer);
  }, [phase, countdown]);

  const handleNextStep = useCallback(() => {
    if (stepIndex < stageItems.length - 1) {
      setStepIndex((i) => i + 1);
      setStepElapsedMs(0);
      audioEngine.playCue();
    } else {
      void finishStage(false);
    }
  }, [stepIndex, stageItems.length, finishStage]);

  const handlePrevStep = useCallback(() => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      setStepElapsedMs(0);
      audioEngine.playCue();
    }
  }, [stepIndex]);

  const handleJumpToStep = useCallback((idx: number) => {
    setStepIndex(idx);
    setStepElapsedMs(0);
    audioEngine.playCue();
  }, []);

  const handlePauseToggle = useCallback(() => {
    if (phase === 'PLAYING') {
      setPhase('PAUSED');
      audioEngine.stop();
    } else if (phase === 'PAUSED') {
      setPhase('PLAYING');
      const beat = BEATS.find((b) => b.id === selectedBeatId);
      audioEngine.start(beat);
    }
  }, [phase, selectedBeatId]);

  // Auto-flow step clock
  useEffect(() => {
    if (phase !== 'PLAYING' || flowMode !== 'auto') return;
    const interval = window.setInterval(() => {
      setStepElapsedMs((prev) => {
        const next = prev + 100;
        if (next >= stepDurationMs) {
          return stepDurationMs;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [phase, flowMode, stepDurationMs]);

  useEffect(() => {
    if (phase === 'PLAYING' && flowMode === 'auto' && stepElapsedMs >= stepDurationMs) {
      handleNextStep();
    }
  }, [phase, flowMode, stepElapsedMs, stepDurationMs, handleNextStep]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');

      if (phase === 'PLAYING' || phase === 'PAUSED') {
        if (isTyping) return;
        if (e.code === 'Space' || e.code === 'ArrowRight') {
          e.preventDefault();
          handleNextStep();
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          handlePrevStep();
        } else if (e.key === 'p' || e.key === 'P') {
          e.preventDefault();
          handlePauseToggle();
        } else if (e.code === 'Escape') {
          e.preventDefault();
          void finishStage(true);
        }
      } else if (phase === 'COUNTDOWN' && e.code === 'Escape') {
        e.preventDefault();
        void finishStage(true);
      } else if (activeModal !== 'none' && e.code === 'Escape') {
        setActiveModal('none');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, activeModal, handleNextStep, handlePrevStep, handlePauseToggle, finishStage]);

  const handleCloseModal = useCallback(() => {
    setActiveModal('none');
    if (phase === 'SUMMARY') {
      setPhase('SETUP');
    }
  }, [phase]);

  const handleGoHome = useCallback(() => {
    setActiveModal('none');
    if (phase === 'SUMMARY') {
      setPhase('SETUP');
    }
  }, [phase]);

  const handleAddWord = useCallback(
    (word: string) => {
      setCustomWords((prev) => [word, ...prev]);
      showToast(`“${word}” kart destene eklendi.`, 'success');
    },
    [showToast]
  );

  const handleDeleteWord = useCallback((idx: number) => {
    setCustomWords((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  const handleAddScenario = useCallback(
    (role: string, text: string) => {
      setCustomScenarios((prev) => [{ role, text }, ...prev]);
      showToast('Özel senaryon eklendi.', 'success');
    },
    [showToast]
  );

  const handleDeleteScenario = useCallback((idx: number) => {
    setCustomScenarios((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  const customTotalCount = customWords.length + customScenarios.length;

  return (
    <div className="min-h-[100dvh] flex flex-col lg:flex-row">
      {/* Desktop Left Navigation */}
      <Sidebar
        activeModal={activeModal}
        onOpenModal={setActiveModal}
        onGoHome={handleGoHome}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 px-4 sm:px-7 lg:px-9 py-4 sm:py-6 pb-8 max-w-[1260px] w-full mx-auto">
        {/* Top Bar (compact on mobile, balanced on desktop) */}
        <header className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={handleGoHome}
              className="lg:hidden font-display font-extrabold text-[19px] tracking-tight text-[#ffd426] whitespace-nowrap shrink-0 mr-1"
            >
              LAF SENDE
            </button>

            <p className="hidden lg:block text-[14px] font-semibold text-white/70 truncate">
              Günlük Konuşma ve Doğaçlama Tiyatro Oyunu
            </p>

            {/* Quick utility icons (visible on tablet/mobile where sidebar is hidden) */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveModal('howto')}
                aria-label="Nasıl Oynanır?"
                className="w-10 h-10 rounded-xl bg-white/[0.09] hover:bg-white/[0.16] text-white flex items-center justify-center transition-colors"
              >
                <HelpCircle className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('tips')}
                aria-label="Nefes ve Konuşma İpuçları"
                className="w-10 h-10 rounded-xl bg-white/[0.09] hover:bg-white/[0.16] text-white flex items-center justify-center transition-colors"
              >
                <Wind className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('custom')}
                aria-label="Kendi Kartını Ekle"
                className="w-10 h-10 rounded-xl bg-white/[0.09] hover:bg-white/[0.16] text-white flex items-center justify-center transition-colors"
              >
                <Plus className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Multiplayer Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={multiplayer}
              onClick={() => setMultiplayer((m) => !m)}
              className="min-h-[40px] flex items-center gap-2.5 bg-white/[0.09] hover:bg-white/[0.14] border border-white/[0.1] px-3.5 rounded-full text-[13px] font-bold text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426]"
            >
              <Users className="w-4 h-4 shrink-0 text-white/80" />
              <span className="hidden sm:inline">Eşli Mod</span>
              <span
                className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                  multiplayer ? 'bg-[#18d470]' : 'bg-white/25'
                }`}
                aria-hidden="true"
              >
                <span
                  className={`w-4 h-4 rounded-full bg-white shadow transition-transform duration-150 ${
                    multiplayer ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>

            <span className="hidden sm:inline text-[13px] font-semibold text-white/60 whitespace-nowrap">
              Türkçe · 2026
            </span>
          </div>
        </header>

        {/* Two-Column Setup Stage */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_1.22fr] gap-5 sm:gap-6 items-stretch">
          <BeatPanel
            selectedBeatId={selectedBeatId}
            onSelectBeat={handleSelectBeat}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            favFilter={favFilter}
            onToggleFavFilter={() => setFavFilter((f) => !f)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            isPreviewPlaying={isPreviewPlaying}
            onTogglePreview={handleTogglePreview}
            volume={volume}
            onVolumeChange={handleVolumeChange}
          />

          <DeckPanel
            mode={mode}
            onModeChange={(nextMode) => setMode(nextMode)}
            deck={currentDeck}
            deckIndex={deckIndex}
            totalDecks={DECKS.length}
            onPrevDeck={() =>
              setDeckIndex((i) => (i - 1 + DECKS.length) % DECKS.length)
            }
            onNextDeck={() => setDeckIndex((i) => (i + 1) % DECKS.length)}
            previewSeed={previewSeed}
            onShufflePreview={() => setPreviewSeed((s) => s + 1)}
            flowMode={flowMode}
            onFlowModeChange={setFlowMode}
            speed={speed}
            onSpeedChange={setSpeed}
            cardCount={cardCount}
            onCardCountChange={setCardCount}
            onResetDefaults={handleResetDefaults}
            onOpenCustomModal={() => setActiveModal('custom')}
            customCount={customTotalCount}
          />
        </main>

        {/* Bottom Launch Bar */}
        <footer className="mt-6 pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleToggleRecPref}
            aria-pressed={recEnabled}
            className={`min-h-[54px] px-5 rounded-2xl border text-[13.5px] font-extrabold inline-flex items-center justify-center gap-2.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd426] ${
              recEnabled
                ? 'bg-[#ff5475]/20 border-[#ff5475] text-white'
                : 'bg-[#1a113d]/85 border-white/[0.16] text-white/85 hover:text-white hover:border-white/30'
            }`}
          >
            {recEnabled ? (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5475] animate-rec-pulse shrink-0" />
                <Mic className="w-4 h-4 text-[#ff5475] shrink-0" />
                <span className="whitespace-nowrap">Ses Kaydı (Açık)</span>
              </>
            ) : (
              <>
                <MicOff className="w-4 h-4 text-white/60 shrink-0" />
                <span className="whitespace-nowrap">Ses Kaydı (Kapalı)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={startStage}
            className="min-h-[54px] sm:min-w-[290px] px-8 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-display text-[19px] font-extrabold inline-flex items-center justify-center gap-2.5 shadow-[0_12px_28px_rgba(255,212,38,0.28)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
          >
            <Play className="w-5 h-5" fill="currentColor" />
            <span>Sahneye Çık</span>
          </button>
        </footer>
      </div>

      {/* Fullscreen Active Stage */}
      <StageOverlay
        phase={phase}
        mode={mode}
        flowMode={flowMode}
        multiplayer={multiplayer}
        countdown={countdown}
        items={stageItems}
        scenario={stageScenario}
        stepIndex={stepIndex}
        stepElapsedMs={stepElapsedMs}
        stepDurationMs={stepDurationMs}
        isRecordingLive={isRecordingLive}
        micLevel={micLevel}
        onPauseToggle={handlePauseToggle}
        onPrevStep={handlePrevStep}
        onNextStep={handleNextStep}
        onJumpToStep={handleJumpToStep}
        onFinishEarly={() => void finishStage(true)}
      />

      {/* Modals */}
      <Modals
        activeModal={activeModal}
        onClose={handleCloseModal}
        summaryTitle={summaryTitle}
        summaryEarlyExit={summaryEarlyExit}
        summaryItems={stageItems}
        recording={recordingResult}
        onPlayAgain={() => void startStage()}
        customWords={customWords}
        customScenarios={customScenarios}
        onAddWord={handleAddWord}
        onDeleteWord={handleDeleteWord}
        onAddScenario={handleAddScenario}
        onDeleteScenario={handleDeleteScenario}
      />

      {/* Non-blocking Toast */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
