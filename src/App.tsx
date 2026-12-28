import {
  HelpCircle,
  Maximize2,
  Minimize2,
  Plus,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { audioEngine } from './audio/audioEngine';
import { micRecorder } from './audio/micRecorder';
import { DeckPanel } from './components/DeckPanel';
import { Modals } from './components/Modals';
import { StageOverlay } from './components/StageOverlay';
import { Toast } from './components/Toast';
import {
  DECKS,
  EMOTIONS,
  GENRES,
  getBriefingDurationMs,
  getStepDurationMs,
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
  const [mode, setMode] = useState<GameMode>('janra');
  const [playerCount, setPlayerCount] = useState<PlayerCount>(2);
  const [deckIndex, setDeckIndex] = useState(0);
  const [emotionCategory, setEmotionCategory] = useState<EmotionCategory | 'all'>('all');
  const [ambienceEnabled, setAmbienceEnabled] = useState(true);
  const [ambienceVolume, setAmbienceVolume] = useState(0.32);
  const [flowMode, setFlowMode] = useState<FlowMode>('manual');
  const [speed, setSpeed] = useState<SpeedSetting>('normal');
  const [cardCount, setCardCount] = useState(6);
  const [recEnabled, setRecEnabled] = useState(false);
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
      roles:
        Array.isArray(sc.roles) && sc.roles.length > 0
          ? sc.roles
          : ['1. Oyuncu', '2. Oyuncu', '3. Oyuncu', '4. Oyuncu'],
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
  const [recordingResult, setRecordingResult] = useState<RecordingResult | null>(null);

  const showToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'info') => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), text, tone });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3500);
    },
    []
  );

  useEffect(() => {
    audioEngine.setVolume(ambienceVolume);
    return () => {
      audioEngine.stop();
      micRecorder.revokeLastUrl();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    let wakeLock: { release: () => Promise<void> } | null = null;
    const shouldLock = phase === 'BRIEFING' || phase === 'GENRE_BRIEFING' || phase === 'PLAYING';
    if (shouldLock && 'wakeLock' in navigator) {
      const nav = navigator as unknown as {
        wakeLock: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
      };
      nav.wakeLock.request('screen').then((lock) => { wakeLock = lock; }).catch(() => {});
    }
    return () => {
      if (wakeLock) void wakeLock.release().catch(() => {});
    };
  }, [phase]);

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
      showToast('Tam ekran desteklenmiyor.', 'info');
    }
  }, [showToast]);

  const handleToggleAmbience = useCallback(() => {
    setAmbienceEnabled((prev) => {
      const next = !prev;
      audioEngine.setMuted(!next);
      if (next && activeAmbience && phase !== 'SETUP' && phase !== 'SUMMARY' && !audioEngine.getIsPlaying()) {
        audioEngine.start(activeAmbience);
      }
      return next;
    });
  }, [activeAmbience, phase]);

  const handleAmbienceVolumeChange = useCallback(
    (val: number) => {
      setAmbienceVolume(val);
      audioEngine.setVolume(val);
      if (val > 0 && !ambienceEnabled) {
        setAmbienceEnabled(true);
        audioEngine.setMuted(false);
      }
    },
    [ambienceEnabled]
  );

  const handleToggleRecPref = useCallback(async () => {
    if (!recEnabled) {
      const access = await micRecorder.requestAccess();
      if (!access.ok) {
        showToast(access.error ?? 'Mikrofon izni alınamadı.', 'warning');
        return;
      }
      setRecEnabled(true);
    } else {
      setRecEnabled(false);
    }
  }, [recEnabled, showToast]);

  const finishStage = useCallback(async () => {
    audioEngine.stop();
    setPhase('SUMMARY');
    setIsRecordingLive(false);
    setMicLevel(0);
    const rec = await micRecorder.stopRecording();
    setRecordingResult(rec);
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

    const rolesPool =
      pickedScenario?.roles && pickedScenario.roles.length > 0
        ? pickedScenario.roles
        : ['1. Oyuncu', '2. Oyuncu', '3. Oyuncu', '4. Oyuncu'];
    setAssignedRoles(
      Array.from({ length: playerCount }, (_, i) => rolesPool[i % rolesPool.length])
    );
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
    setPhase('BRIEFING');

    audioEngine.setMuted(!ambienceEnabled);
    audioEngine.setVolume(ambienceVolume);
    if (ambienceEnabled) audioEngine.start(amb);

    if (recEnabled) {
      const started = await micRecorder.startRecording(setMicLevel);
      setIsRecordingLive(started.ok);
    } else {
      setIsRecordingLive(false);
    }
  }, [currentDeck, mode, playerCount, cardCount, emotionCategory, ambienceEnabled, ambienceVolume, recEnabled]);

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
    if (ambienceEnabled) audioEngine.start(nextAmb);
    setPhase('PLAYING');
  }, [activeGenre, stageScenario, ambienceEnabled]);

  const handleReplaySameSceneNewGenre = useCallback(() => {
    setActiveModal('none');
    const nextGenre = pickDifferentGenre(activeGenre?.id);
    setActiveGenre(nextGenre);
    setPhase('GENRE_BRIEFING');
    const nextAmb = nextGenre.ambience ?? stageScenario?.ambience ?? 'cafe_restaurant';
    setActiveAmbience(nextAmb);
    if (ambienceEnabled) audioEngine.start(nextAmb);
  }, [activeGenre, pickDifferentGenre, stageScenario, ambienceEnabled]);

  useEffect(() => {
    if (phase !== 'BRIEFING' || flowMode !== 'auto') return;
    const interval = window.setInterval(() => {
      setBriefingElapsedMs((prev) => Math.min(briefingDurationMs, prev + 100));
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
      const nextGenre = pickDifferentGenre();
      setActiveGenre(nextGenre);
      if (nextGenre.ambience) {
        setActiveAmbience(nextGenre.ambience);
        if (ambienceEnabled) audioEngine.start(nextGenre.ambience);
      }
      setPhase('GENRE_BRIEFING');
    } else {
      void finishStage();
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
      if (ambienceEnabled && activeAmbience) audioEngine.start(activeAmbience);
    }
  }, [phase, ambienceEnabled, activeAmbience]);

  useEffect(() => {
    if (phase !== 'PLAYING' || flowMode !== 'auto') return;
    const interval = window.setInterval(() => {
      setStepElapsedMs((prev) => Math.min(stepDurationMs, prev + 100));
    }, 100);
    return () => window.clearInterval(interval);
  }, [phase, flowMode, stepDurationMs]);

  useEffect(() => {
    if (phase === 'PLAYING' && flowMode === 'auto' && stepElapsedMs >= stepDurationMs) {
      handleNextStep();
    }
  }, [phase, flowMode, stepElapsedMs, stepDurationMs, handleNextStep]);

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
          void finishStage();
        }
      } else if (phase === 'GENRE_BRIEFING') {
        if (e.code === 'Enter' || e.code === 'Space') {
          if (target?.tagName === 'BUTTON') return;
          e.preventDefault();
          handleStartGenreReplay();
        } else if (e.code === 'Escape' || e.code === 'BrowserBack') {
          e.preventDefault();
          void finishStage();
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
          void finishStage();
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
    if (phase === 'SUMMARY') setPhase('SETUP');
  }, [phase]);

  const handleAddWord = useCallback(
    (word: string) => {
      setCustomWords((prev) => [word, ...prev]);
      showToast('Eklendi.', 'success');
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
      showToast('Eklendi.', 'success');
    },
    [showToast]
  );

  const handleDeleteScenario = useCallback((idx: number) => {
    setCustomScenarios((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col px-4 sm:px-6 py-4 sm:py-6 pt-safe pb-safe">
      {/* Ultra-clean Top Header (No Sidebar!) */}
      <header className="w-full max-w-[640px] 2xl:max-w-[780px] mx-auto flex items-center justify-between mb-6 sm:mb-8">
        <h1 className="font-display font-extrabold text-[22px] sm:text-[26px] 2xl:text-[32px] tracking-tight text-[#ffd426]">
          LAF SENDE
        </h1>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveModal('custom')}
            aria-label="Kart ekle"
            title="Kendi kartını ekle"
            className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/80 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            <Plus className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('howto')}
            aria-label="Nasıl oynanır?"
            title="Nasıl oynanır?"
            className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/80 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
            title="Tam ekran"
            className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/80 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Centered Clean Setup Card */}
      <main className="flex-1 flex flex-col justify-center">
        <DeckPanel
          mode={mode}
          onModeChange={setMode}
          playerCount={playerCount}
          onPlayerCountChange={setPlayerCount}
          deckIndex={deckIndex}
          onSelectDeck={setDeckIndex}
          allDecks={DECKS}
          flowMode={flowMode}
          onFlowModeChange={setFlowMode}
          speed={speed}
          onSpeedChange={setSpeed}
          cardCount={cardCount}
          onCardCountChange={setCardCount}
          emotionCategory={emotionCategory}
          onEmotionCategoryChange={setEmotionCategory}
          ambienceEnabled={ambienceEnabled}
          onToggleAmbience={handleToggleAmbience}
          ambienceVolume={ambienceVolume}
          onAmbienceVolumeChange={handleAmbienceVolumeChange}
          recEnabled={recEnabled}
          onToggleRec={() => void handleToggleRecPref()}
          onStart={() => void startStage()}
        />
      </main>

      {/* Fullscreen Stage */}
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
        onFinishEarly={() => void finishStage()}
      />

      {/* Modals */}
      <Modals
        activeModal={activeModal}
        onClose={handleCloseModal}
        mode={mode}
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

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
