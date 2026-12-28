import {
  HelpCircle,
  Maximize2,
  Mic,
  MicOff,
  Minimize2,
  Play,
  Plus,
  Sparkles,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { audioEngine } from './audio/audioEngine';
import { micRecorder } from './audio/micRecorder';
import { DeckPanel } from './components/DeckPanel';
import { Modals } from './components/Modals';
import { Sidebar } from './components/Sidebar';
import { StageOverlay } from './components/StageOverlay';
import { Toast } from './components/Toast';
import {
  DECKS,
  EMOTIONS,
  GENRES,
  getBriefingDurationMs,
  getStepDurationMs,
  PRAISE_TITLES,
  SECRET_TASKS,
  shuffleArray,
} from './data/gameData';
import type {
  AmbienceType,
  DeckItem,
  EmotionCategory,
  EmotionItem,
  FlowMode,
  GameMode,
  GenreItem,
  ModalType,
  PlayerCount,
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
  const [playerCount, setPlayerCount] = useState<PlayerCount>(2);
  const [deckIndex, setDeckIndex] = useState(0);
  const [emotionCategory, setEmotionCategory] = useState<EmotionCategory | 'all'>('all');
  const [ambienceEnabled, setAmbienceEnabled] = useState(true);
  const [ambienceVolume, setAmbienceVolume] = useState(0.32);
  const [flowMode, setFlowMode] = useState<FlowMode>('manual');
  const [speed, setSpeed] = useState<SpeedSetting>('normal');
  const [cardCount, setCardCount] = useState(6);
  const [recEnabled, setRecEnabled] = useState(false);
  const [previewSeed, setPreviewSeed] = useState(0);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Persisted user collections
  const [customWords, setCustomWords] = useState<string[]>(() => {
    const saved = readStorageJson<string[]>('ls_custom_words', []);
    return Array.isArray(saved) ? saved : [];
  });

  const [customScenarios, setCustomScenarios] = useState<ScenarioItem[]>(() => {
    const saved = readStorageJson<ScenarioItem[]>('ls_custom_scenarios', []);
    if (!Array.isArray(saved)) return [];
    return saved.map((sc) => ({
      role: sc.role,
      text: sc.text,
      roles: Array.isArray(sc.roles) && sc.roles.length > 0 ? sc.roles : ['1. Oyuncu', '2. Oyuncu', '3. Oyuncu', '4. Oyuncu'],
      ambience: sc.ambience ?? 'cafe_restaurant',
    }));
  });

  // UI overlays & notifications
  const [activeModal, setActiveModal] = useState<ModalType>('none');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Active stage state machine
  const [phase, setPhase] = useState<StagePhase>('SETUP');
  const [stageItems, setStageItems] = useState<(string | EmotionItem)[]>([]);
  const [stageScenario, setStageScenario] = useState<ScenarioItem | null>(null);
  const [activeAmbience, setActiveAmbience] = useState<AmbienceType | null>(null);
  const [assignedRoles, setAssignedRoles] = useState<string[]>([]);
  const [secretTasks, setSecretTasks] = useState<string[]>([]);
  const [genreRound, setGenreRound] = useState(0);
  const [activeGenre, setActiveGenre] = useState<GenreItem | null>(null);
  const [briefingElapsedMs, setBriefingElapsedMs] = useState(0);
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

  // Subscribe to real audio engine & clean up on unmount
  useEffect(() => {
    const unsub = audioEngine.subscribe((playing) => {
      setIsPreviewPlaying(playing);
    });
    audioEngine.setVolume(ambienceVolume);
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

  // Track fullscreen changes (TV / desktop)
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keep screen awake on phone/TV during active stage
  useEffect(() => {
    let wakeLock: { release: () => Promise<void> } | null = null;
    const shouldLock = phase === 'BRIEFING' || phase === 'GENRE_BRIEFING' || phase === 'PLAYING';
    if (shouldLock && 'wakeLock' in navigator) {
      const nav = navigator as unknown as {
        wakeLock: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
      };
      nav.wakeLock
        .request('screen')
        .then((lock) => {
          wakeLock = lock;
        })
        .catch(() => {});
    }
    return () => {
      if (wakeLock) {
        void wakeLock.release().catch(() => {});
      }
    };
  }, [phase]);

  // Persist user collections to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem('ls_custom_words', JSON.stringify(customWords));
    } catch {}
  }, [customWords]);

  useEffect(() => {
    try {
      window.localStorage.setItem('ls_custom_scenarios', JSON.stringify(customScenarios));
    } catch {}
  }, [customScenarios]);

  const currentDeck: DeckItem = useMemo(() => {
    const base = DECKS[deckIndex] ?? DECKS[0];
    return {
      ...base,
      words: [...customWords, ...base.words],
      scenarios: [...customScenarios, ...base.scenarios],
    };
  }, [deckIndex, customWords, customScenarios]);

  const totalWordsCount = useMemo(
    () => DECKS.reduce((acc, d) => acc + d.words.length, 0) + customWords.length,
    [customWords.length]
  );

  const totalScenariosCount = useMemo(
    () => DECKS.reduce((acc, d) => acc + d.scenarios.length, 0) + customScenarios.length,
    [customScenarios.length]
  );

  const stepDurationMs = useMemo(() => getStepDurationMs(speed), [speed]);
  const briefingDurationMs = useMemo(() => getBriefingDurationMs(speed), [speed]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      showToast('Tam ekran bu tarayıcıda desteklenmiyor.', 'info');
    }
  }, [showToast]);

  const handleToggleAmbience = useCallback(() => {
    setAmbienceEnabled((prev) => {
      const next = !prev;
      audioEngine.setMuted(!next);
      if (next && activeAmbience && phase !== 'SETUP' && phase !== 'SUMMARY' && !audioEngine.getIsPlaying()) {
        audioEngine.start(activeAmbience);
      } else if (!next && audioEngine.getIsPlaying() && phase === 'SETUP') {
        audioEngine.stop();
      }
      return next;
    });
  }, [activeAmbience, phase]);

  const handleAmbienceVolumeChange = useCallback((val: number) => {
    setAmbienceVolume(val);
    audioEngine.setVolume(val);
    if (val > 0 && !ambienceEnabled) {
      setAmbienceEnabled(true);
      audioEngine.setMuted(false);
    }
  }, [ambienceEnabled]);

  const handlePreviewAmbience = useCallback(
    (amb: AmbienceType) => {
      if (audioEngine.getIsPlaying() && audioEngine.getCurrentAmbience() === amb) {
        audioEngine.stop();
        return;
      }
      if (!ambienceEnabled) {
        setAmbienceEnabled(true);
        audioEngine.setMuted(false);
      }
      audioEngine.setVolume(ambienceVolume);
      audioEngine.start(amb);
      showToast('Gerçek ortam kaydı önizleniyor (durdurmak için tekrar dokun).', 'info');
    },
    [ambienceEnabled, ambienceVolume, showToast]
  );

  const handleToggleRecPref = useCallback(async () => {
    if (!recEnabled) {
      const access = await micRecorder.requestAccess();
      if (!access.ok) {
        showToast(access.error ?? 'Mikrofon izni alınamadı.', 'warning');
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
    setPlayerCount(2);
    setDeckIndex(0);
    setEmotionCategory('all');
    setFlowMode('manual');
    setSpeed('normal');
    setCardCount(6);
    setAmbienceEnabled(true);
    setAmbienceVolume(0.32);
    audioEngine.setMuted(false);
    audioEngine.setVolume(0.32);
    audioEngine.stop();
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

  const pickDifferentGenre = useCallback((excludeId?: string): GenreItem => {
    const candidates = excludeId ? GENRES.filter((g) => g.id !== excludeId) : GENRES;
    return shuffleArray(candidates)[0] ?? GENRES[0];
  }, []);

  const startStage = useCallback(async () => {
    audioEngine.stop(true);
    setActiveModal('none');
    setRecordingResult(null);

    const pickedScenario = shuffleArray(currentDeck.scenarios)[0];
    setStageScenario(pickedScenario);
    const amb = pickedScenario?.ambience ?? 'cafe_restaurant';
    setActiveAmbience(amb);

    // Assign distinct roles tailored to 1-4 players
    const rolesPool =
      pickedScenario?.roles && pickedScenario.roles.length > 0
        ? pickedScenario.roles
        : ['1. Oyuncu', '2. Oyuncu', '3. Oyuncu', '4. Oyuncu'];
    const rolesForPlayers = Array.from({ length: playerCount }, (_, i) =>
      rolesPool[i % rolesPool.length]
    );
    setAssignedRoles(rolesForPlayers);
    setSecretTasks(shuffleArray(SECRET_TASKS).slice(0, playerCount));

    if (mode === 'duygu') {
      const pool =
        emotionCategory === 'all'
          ? EMOTIONS
          : EMOTIONS.filter((e) => e.category === emotionCategory);
      setStageItems(shuffleArray(pool).slice(0, Math.min(cardCount, pool.length)));
    } else {
      setStageItems(shuffleArray(currentDeck.words).slice(0, cardCount));
    }

    setGenreRound(0);
    setActiveGenre(null);
    setStepIndex(0);
    setStepElapsedMs(0);
    setBriefingElapsedMs(0);

    // ALWAYS show the Briefing (Read & Understand) screen FIRST so users aren't rushed!
    setPhase('BRIEFING');

    audioEngine.setMuted(!ambienceEnabled);
    audioEngine.setVolume(ambienceVolume);
    if (ambienceEnabled) {
      audioEngine.start(amb);
    }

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
  }, [
    currentDeck,
    mode,
    playerCount,
    cardCount,
    emotionCategory,
    ambienceEnabled,
    ambienceVolume,
    recEnabled,
    showToast,
  ]);

  const handleConfirmBriefing = useCallback(() => {
    setStepIndex(0);
    setStepElapsedMs(0);
    setPhase('PLAYING');
  }, []);

  const handleShuffleGenre = useCallback(() => {
    setActiveGenre((prev) => pickDifferentGenre(prev?.id));
  }, [pickDifferentGenre]);

  const handleStartGenreReplay = useCallback(() => {
    setGenreRound((r) => r + 1);
    setStepIndex(0);
    setStepElapsedMs(0);
    const nextAmb = activeGenre?.ambience ?? stageScenario?.ambience ?? 'cafe_restaurant';
    setActiveAmbience(nextAmb);
    if (ambienceEnabled) {
      audioEngine.start(nextAmb);
    }
    setPhase('PLAYING');
  }, [activeGenre, stageScenario, ambienceEnabled]);

  const handleReplaySameSceneNewGenre = useCallback(() => {
    setActiveModal('none');
    const nextGenre = pickDifferentGenre(activeGenre?.id);
    setActiveGenre(nextGenre);
    setPhase('GENRE_BRIEFING');
    const nextAmb = nextGenre.ambience ?? stageScenario?.ambience ?? 'cafe_restaurant';
    setActiveAmbience(nextAmb);
    if (ambienceEnabled) {
      audioEngine.start(nextAmb);
    }
  }, [activeGenre, pickDifferentGenre, stageScenario, ambienceEnabled]);

  // Auto-flow briefing clock (gives generous reading time before advancing to cards)
  useEffect(() => {
    if (phase !== 'BRIEFING' || flowMode !== 'auto') return;
    const interval = window.setInterval(() => {
      setBriefingElapsedMs((prev) => {
        const next = prev + 100;
        if (next >= briefingDurationMs) return briefingDurationMs;
        return next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [phase, flowMode, briefingDurationMs]);

  useEffect(() => {
    if (phase === 'BRIEFING' && flowMode === 'auto' && briefingElapsedMs >= briefingDurationMs) {
      handleConfirmBriefing();
    }
  }, [phase, flowMode, briefingElapsedMs, briefingDurationMs, handleConfirmBriefing]);

  const handleNextStep = useCallback(() => {
    if (stepIndex < stageItems.length - 1) {
      setStepIndex((i) => i + 1);
      setStepElapsedMs(0);
    } else if (mode === 'janra' && genreRound === 0) {
      // Transition cleanly to Genre Replay announcement with the SAME scene, roles & words!
      const nextGenre = pickDifferentGenre();
      setActiveGenre(nextGenre);
      if (nextGenre.ambience) {
        setActiveAmbience(nextGenre.ambience);
        if (ambienceEnabled) audioEngine.start(nextGenre.ambience);
      }
      setPhase('GENRE_BRIEFING');
    } else {
      void finishStage(false);
    }
  }, [stepIndex, stageItems.length, mode, genreRound, pickDifferentGenre, ambienceEnabled, finishStage]);

  const handlePrevStep = useCallback(() => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      setStepElapsedMs(0);
    }
  }, [stepIndex]);

  const handleJumpToStep = useCallback((idx: number) => {
    setStepIndex(idx);
    setStepElapsedMs(0);
  }, []);

  const handlePauseToggle = useCallback(() => {
    if (phase === 'PLAYING') {
      setPhase('PAUSED');
      audioEngine.stop();
    } else if (phase === 'PAUSED') {
      setPhase('PLAYING');
      if (ambienceEnabled && activeAmbience) {
        audioEngine.start(activeAmbience);
      }
    }
  }, [phase, ambienceEnabled, activeAmbience]);

  // Auto-flow step clock
  useEffect(() => {
    if (phase !== 'PLAYING' || flowMode !== 'auto') return;
    const interval = window.setInterval(() => {
      setStepElapsedMs((prev) => {
        const next = prev + 100;
        if (next >= stepDurationMs) return stepDurationMs;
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

  // Keyboard & TV remote shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');
      if (isTyping) return;

      if (phase === 'BRIEFING') {
        if (e.code === 'Enter' || e.code === 'Space') {
          if (target?.tagName === 'BUTTON') return;
          e.preventDefault();
          handleConfirmBriefing();
        } else if (e.code === 'Escape' || e.code === 'BrowserBack') {
          e.preventDefault();
          void finishStage(true);
        }
      } else if (phase === 'GENRE_BRIEFING') {
        if (e.code === 'Enter' || e.code === 'Space') {
          if (target?.tagName === 'BUTTON') return;
          e.preventDefault();
          handleStartGenreReplay();
        } else if (e.code === 'Escape' || e.code === 'BrowserBack') {
          e.preventDefault();
          void finishStage(true);
        }
      } else if (phase === 'PLAYING' || phase === 'PAUSED') {
        if (e.code === 'Space' || e.code === 'ArrowRight') {
          if (e.code === 'Space' && target?.tagName === 'BUTTON') return;
          e.preventDefault();
          handleNextStep();
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          handlePrevStep();
        } else if (e.key === 'p' || e.key === 'P' || e.key === 'MediaPlayPause') {
          e.preventDefault();
          handlePauseToggle();
        } else if (e.key === 'm' || e.key === 'M') {
          e.preventDefault();
          handleToggleAmbience();
        } else if (e.code === 'Escape' || e.code === 'BrowserBack') {
          e.preventDefault();
          void finishStage(true);
        }
      } else if (activeModal !== 'none' && e.code === 'Escape') {
        setActiveModal('none');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    phase,
    activeModal,
    handleConfirmBriefing,
    handleStartGenreReplay,
    handleNextStep,
    handlePrevStep,
    handlePauseToggle,
    handleToggleAmbience,
    finishStage,
  ]);

  const handleCloseModal = useCallback(() => {
    setActiveModal('none');
    if (phase === 'SUMMARY') {
      setPhase('SETUP');
    }
  }, [phase]);

  const handleGoHome = useCallback(() => {
    audioEngine.stop();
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
      setCustomScenarios((prev) => [
        {
          role,
          text,
          roles: ['1. Oyuncu', '2. Oyuncu', '3. Oyuncu', '4. Oyuncu'],
          ambience: 'cafe_restaurant',
        },
        ...prev,
      ]);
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
      {/* Desktop / TV Left Navigation */}
      <Sidebar
        activeModal={activeModal}
        onOpenModal={setActiveModal}
        onGoHome={handleGoHome}
        totalWordsCount={totalWordsCount}
        totalScenariosCount={totalScenariosCount}
        totalGenresCount={GENRES.length}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 px-4 sm:px-7 lg:px-10 2xl:px-16 py-4 sm:py-6 2xl:py-9 pb-8 max-w-[1260px] 2xl:max-w-[1600px] w-full mx-auto">
        {/* Top Bar */}
        <header className="flex items-center justify-between gap-3 mb-4 sm:mb-5 2xl:mb-7">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={handleGoHome}
              className="lg:hidden font-display font-extrabold text-[19px] tracking-tight text-[#ffd426] whitespace-nowrap shrink-0 mr-1"
            >
              LAF SENDE
            </button>

            <p className="hidden lg:block text-[14px] 2xl:text-[17px] font-semibold text-white/70 truncate">
              Doğaçlama Tiyatro · 1–4 Oyuncu · Gerçek Ortam Sesleri
            </p>

            {/* Quick utility icons (mobile / tablet) */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveModal('howto')}
                aria-label="Nasıl Oynanır?"
                className="w-10 h-10 rounded-xl bg-white/[0.09] hover:bg-white/[0.16] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
              >
                <HelpCircle className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('tips')}
                aria-label="Sahne İpuçları"
                className="w-10 h-10 rounded-xl bg-white/[0.09] hover:bg-white/[0.16] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
              >
                <Sparkles className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('custom')}
                aria-label="Kendi Kartını Ekle"
                className="w-10 h-10 rounded-xl bg-white/[0.09] hover:bg-white/[0.16] text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
              >
                <Plus className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran yap'}
              title={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran (TV modu)'}
              className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/[0.09] hover:bg-white/[0.16] border border-white/[0.1] text-white/85 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 2xl:w-5 2xl:h-5" />
              ) : (
                <Maximize2 className="w-4 h-4 2xl:w-5 2xl:h-5" />
              )}
            </button>
          </div>
        </header>

        {/* Setup Stage */}
        <main className="flex-1 flex flex-col justify-center">
          <DeckPanel
            mode={mode}
            onModeChange={(nextMode) => setMode(nextMode)}
            playerCount={playerCount}
            onPlayerCountChange={setPlayerCount}
            deck={currentDeck}
            deckIndex={deckIndex}
            totalDecks={DECKS.length}
            allDecks={DECKS}
            onPrevDeck={() =>
              setDeckIndex((i) => (i - 1 + DECKS.length) % DECKS.length)
            }
            onNextDeck={() => setDeckIndex((i) => (i + 1) % DECKS.length)}
            onSelectDeck={(idx) => setDeckIndex(idx)}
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
            emotionCategory={emotionCategory}
            onEmotionCategoryChange={setEmotionCategory}
            ambienceEnabled={ambienceEnabled}
            onToggleAmbience={handleToggleAmbience}
            ambienceVolume={ambienceVolume}
            onAmbienceVolumeChange={handleAmbienceVolumeChange}
            onPreviewAmbience={handlePreviewAmbience}
            isPreviewPlaying={isPreviewPlaying}
          />
        </main>

        {/* Bottom Launch Bar */}
        <footer className="mt-6 2xl:mt-8 pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 2xl:gap-4">
          <button
            type="button"
            onClick={handleToggleRecPref}
            aria-pressed={recEnabled}
            className={`min-h-[54px] 2xl:min-h-[68px] px-5 2xl:px-7 rounded-2xl border text-[13.5px] 2xl:text-[17px] font-extrabold inline-flex items-center justify-center gap-2.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] ${
              recEnabled
                ? 'bg-[#ff5475]/20 border-[#ff5475] text-white'
                : 'bg-[#1a113d]/85 border-white/[0.16] text-white/85 hover:text-white hover:border-white/30'
            }`}
          >
            {recEnabled ? (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5475] animate-rec-pulse shrink-0" />
                <Mic className="w-4 h-4 2xl:w-5 2xl:h-5 text-[#ff5475] shrink-0" />
                <span className="whitespace-nowrap">Ses Kaydı (Açık)</span>
              </>
            ) : (
              <>
                <MicOff className="w-4 h-4 2xl:w-5 2xl:h-5 text-white/60 shrink-0" />
                <span className="whitespace-nowrap">Ses Kaydı (Kapalı)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => void startStage()}
            className="min-h-[54px] 2xl:min-h-[68px] sm:min-w-[300px] 2xl:min-w-[380px] px-8 2xl:px-10 rounded-2xl bg-[#ffd426] hover:bg-[#ffdf54] text-[#24145c] font-display text-[19px] 2xl:text-[24px] font-extrabold inline-flex items-center justify-center gap-2.5 shadow-[0_12px_28px_rgba(255,212,38,0.28)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white whitespace-nowrap"
          >
            <Play className="w-5 h-5 2xl:w-6 2xl:h-6" fill="currentColor" />
            <span>Sahneye Çık</span>
          </button>
        </footer>
      </div>

      {/* Fullscreen Active Stage */}
      <StageOverlay
        phase={phase}
        mode={mode}
        playerCount={playerCount}
        flowMode={flowMode}
        items={stageItems}
        scenario={stageScenario}
        activeAmbience={activeAmbience}
        assignedRoles={assignedRoles}
        secretTasks={secretTasks}
        genreRound={genreRound}
        activeGenre={activeGenre}
        briefingElapsedMs={briefingElapsedMs}
        briefingDurationMs={briefingDurationMs}
        stepIndex={stepIndex}
        stepElapsedMs={stepElapsedMs}
        stepDurationMs={stepDurationMs}
        isRecordingLive={isRecordingLive}
        micLevel={micLevel}
        ambienceEnabled={ambienceEnabled}
        onToggleAmbience={handleToggleAmbience}
        onConfirmBriefing={handleConfirmBriefing}
        onShuffleGenre={handleShuffleGenre}
        onStartGenreReplay={handleStartGenreReplay}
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
        mode={mode}
        summaryTitle={summaryTitle}
        summaryEarlyExit={summaryEarlyExit}
        summaryItems={stageItems}
        lastGenre={activeGenre}
        recording={recordingResult}
        onPlayAgain={() => void startStage()}
        onReplayWithNewGenre={handleReplaySameSceneNewGenre}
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
