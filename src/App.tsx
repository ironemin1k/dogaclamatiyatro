import { HelpCircle, Maximize2, Minimize2, Plus } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { soundFx } from './audio/audioEngine';
import { micRecorder } from './audio/micRecorder';
import { DeckPanel } from './components/DeckPanel';
import { Modals } from './components/Modals';
import { StageOverlay } from './components/StageOverlay';
import { Toast } from './components/Toast';
import {
  EMOTIONS,
  GENRES,
  getBriefingDurationMs,
  getStepDurationMs,
  SCENARIOS,
  SECRET_TASKS,
  shuffleArray,
  WORDS,
} from './data/gameData';
import type {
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
  const [emotionCategory, setEmotionCategory] = useState<EmotionCategory | 'all'>('all');
  const [soundEnabled, setSoundEnabled] = useState(true);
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
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      setToast({ id: Date.now(), text, tone });
      toastTimerRef.current = window.setTimeout(() => setToast(null), 3000);
    },
    []
  );

  useEffect(() => {
    soundFx.setMuted(!soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    return () => {
      micRecorder.revokeLastUrl();
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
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

  const allWords = useMemo(() => [...customWords, ...WORDS], [customWords]);
  const allScenarios = useMemo(() => [...customScenarios, ...SCENARIOS], [customScenarios]);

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

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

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
    soundFx.playFinish();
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
    soundFx.playStart();
    setActiveModal('none');
    setRecordingResult(null);

    const pickedScenario = shuffleArray(allScenarios)[0];
    setStageScenario(pickedScenario);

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
      setStageItems(shuffleArray(allWords).slice(0, cardCount));
    }

    setGenreRound(0);
    setActiveGenre(null);
    setStepIndex(0);
    setStepElapsedMs(0);
    setBriefingElapsedMs(0);
    setPhase('BRIEFING');

    if (recEnabled) {
      const started = await micRecorder.startRecording(setMicLevel);
      setIsRecordingLive(started.ok);
    } else {
      setIsRecordingLive(false);
    }
  }, [allScenarios, allWords, mode, playerCount, cardCount, emotionCategory, recEnabled]);

  const handleConfirmBriefing = useCallback(() => {
    soundFx.playStart();
    setStepIndex(0);
    setStepElapsedMs(0);
    setPhase('PLAYING');
  }, []);

  const handleShuffleGenre = useCallback(() => {
    soundFx.playCard();
    setActiveGenre((prev) => pickDifferentGenre(prev?.id));
  }, [pickDifferentGenre]);

  const handleStartGenreReplay = useCallback(() => {
    soundFx.playStart();
    setGenreRound((r) => r + 1);
    setStepIndex(0);
    setStepElapsedMs(0);
    setPhase('PLAYING');
  }, []);

  const handleReplaySameSceneNewGenre = useCallback(() => {
    soundFx.playGenre();
    setActiveModal('none');
    const nextGenre = pickDifferentGenre(activeGenre?.id);
    setActiveGenre(nextGenre);
    setPhase('GENRE_BRIEFING');
  }, [activeGenre, pickDifferentGenre]);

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
      soundFx.playCard();
      setStepIndex((i) => i + 1);
      setStepElapsedMs(0);
    } else if (mode === 'janra' && genreRound === 0) {
      soundFx.playGenre();
      const nextGenre = pickDifferentGenre();
      setActiveGenre(nextGenre);
      setPhase('GENRE_BRIEFING');
    } else {
      void finishStage();
    }
  }, [stepIndex, stageItems.length, mode, genreRound, pickDifferentGenre, finishStage]);

  const handlePrevStep = useCallback(() => {
    if (stepIndex > 0) {
      soundFx.playBack();
      setStepIndex((i) => i - 1);
      setStepElapsedMs(0);
    }
  }, [stepIndex]);

  const handleJumpToStep = useCallback((idx: number) => {
    soundFx.playCard();
    setStepIndex(idx);
    setStepElapsedMs(0);
  }, []);

  const handlePauseToggle = useCallback(() => {
    soundFx.playBack();
    setPhase((p) => (p === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
  }, []);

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
          handleToggleSound();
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
    handleToggleSound,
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
        { role, text, roles: ['1. Oyuncu', '2. Oyuncu', '3. Oyuncu', '4. Oyuncu'] },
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
      {/* Minimal Top Bar */}
      <header className="w-full max-w-[560px] 2xl:max-w-[700px] mx-auto flex items-center justify-between mb-6 sm:mb-8">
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

      {/* Centered Clean Setup */}
      <main className="flex-1 flex flex-col justify-center">
        <DeckPanel
          mode={mode}
          onModeChange={setMode}
          playerCount={playerCount}
          onPlayerCountChange={setPlayerCount}
          flowMode={flowMode}
          onFlowModeChange={setFlowMode}
          speed={speed}
          onSpeedChange={setSpeed}
          cardCount={cardCount}
          onCardCountChange={setCardCount}
          emotionCategory={emotionCategory}
          onEmotionCategoryChange={setEmotionCategory}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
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
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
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
