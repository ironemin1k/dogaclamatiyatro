import { HelpCircle, Maximize2, Minimize2, Plus } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { soundFx } from './audio/audioEngine';
import { micRecorder } from './audio/micRecorder';
import { DeckPanel } from './components/DeckPanel';
import { Modals } from './components/Modals';
import { StageOverlay } from './components/StageOverlay';
import { Toast } from './components/Toast';
import {
  ABC_LETTERS,
  EMOTIONS,
  GENRES,
  getBriefingDurationMs,
  getStepDurationMs,
  HALF_SENTENCES,
  SCENARIOS,
  shuffleArray,
  TWIST_SABOTAGES,
  WORDS,
} from './data/gameData';
import type {
  FlowMode,
  GameMode,
  GenreItem,
  ModalType,
  PlayerCount,
  RecordingResult,
  ScenarioItem,
  SpeedSetting,
  StagePhase,
  StageStep,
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
  const [mode, setMode] = useState<GameMode>('sahne');
  const [playerCount, setPlayerCount] = useState<PlayerCount>(2);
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
    const saved = readStorageJson<Array<Partial<ScenarioItem> & { role?: string }>>('ls_custom_scenarios', []);
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((sc) => typeof sc.text === 'string' && sc.text.trim().length > 0)
      .map((sc) => ({
        title: sc.title ?? sc.role ?? 'Özel Durum',
        text: sc.text as string,
        soloText: sc.soloText ?? (sc.text as string),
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
  const [stageSteps, setStageSteps] = useState<StageStep[]>([]);
  const [stageScenario, setStageScenario] = useState<ScenarioItem | null>(null);
  const [assignedRoles, setAssignedRoles] = useState<string[]>([]);
  const [playerEmotions, setPlayerEmotions] = useState<string[]>([]);
  const [genreRound, setGenreRound] = useState(0);
  const [activeGenre, setActiveGenre] = useState<GenreItem | null>(null);
  const [peekOpen, setPeekOpen] = useState(false);
  const [briefingElapsedMs, setBriefingElapsedMs] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [stepElapsedMs, setStepElapsedMs] = useState(0);
  const [isRecordingLive, setIsRecordingLive] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [recordingResult, setRecordingResult] = useState<RecordingResult | null>(null);
  const lastScenarioTitleRef = useRef<string | null>(null);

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
    setPeekOpen(false);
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
    setPeekOpen(false);
    setRecordingResult(null);

    const candidates =
      allScenarios.length > 1 && lastScenarioTitleRef.current
        ? allScenarios.filter((s) => s.title !== lastScenarioTitleRef.current)
        : allScenarios;
    const pickedScenario = shuffleArray(candidates)[0];
    lastScenarioTitleRef.current = pickedScenario.title;
    setStageScenario(pickedScenario);

    const rolesPool =
      pickedScenario.roles.length > 0
        ? pickedScenario.roles
        : ['1. Oyuncu', '2. Oyuncu', '3. Oyuncu', '4. Oyuncu'];
    setAssignedRoles(
      Array.from({ length: playerCount }, (_, i) => rolesPool[i % rolesPool.length])
    );

    const shuffledEmotions = shuffleArray(EMOTIONS);
    setPlayerEmotions(
      Array.from({ length: playerCount }, (_, i) => shuffledEmotions[i % shuffledEmotions.length].label)
    );
    let builtSteps: StageStep[];

    if (mode === 'abc') {
      const letters = shuffleArray(ABC_LETTERS).slice(0, cardCount);
      builtSteps = letters.map((letter) => ({
        main: letter,
        sub: '',
        tag: 'Bu harfle başla',
      }));
    } else if (mode === 'yarim') {
      const lines = shuffleArray(HALF_SENTENCES).slice(0, cardCount);
      builtSteps = lines.map((line) => ({
        main: line,
        sub: '',
        tag: 'Cümleyi tamamla',
      }));
    } else if (mode === 'terskose') {
      const words = shuffleArray(allWords).slice(0, cardCount);
      const twists = shuffleArray(TWIST_SABOTAGES);
      // Hold each sabotage steady for 2 cards so players have time to play it out
      builtSteps = words.map((word, idx) => ({
        main: word,
        sub: twists[Math.floor(idx / 2) % twists.length],
        tag: 'Ters köşe',
      }));
    } else {
      const words = shuffleArray(allWords).slice(0, cardCount);
      builtSteps = words.map((word) => ({
        main: word,
        sub: '',
      }));
    }

    setStageSteps(builtSteps);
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
  }, [allScenarios, allWords, mode, playerCount, cardCount, recEnabled]);

  const handleConfirmBriefing = useCallback(() => {
    soundFx.playStart();
    setPeekOpen(false);
    setStepIndex(0);
    setStepElapsedMs(0);
    setPhase('PLAYING');
  }, []);

  const handleShuffleGenre = useCallback(() => {
    soundFx.playCard();
    setActiveGenre((prev) => pickDifferentGenre(prev?.id));
  }, [pickDifferentGenre]);

  const handleRerollEmotion = useCallback((playerIdx: number) => {
    soundFx.playCard();
    setPlayerEmotions((prev) => {
      const current = prev[playerIdx];
      const pool = EMOTIONS.map((e) => e.label).filter((l) => l !== current);
      const next = shuffleArray(pool)[0] ?? EMOTIONS[0].label;
      return prev.map((em, i) => (i === playerIdx ? next : em));
    });
  }, []);

  const handleStartGenreReplay = useCallback(() => {
    soundFx.playStart();
    setPeekOpen(false);
    setGenreRound((r) => r + 1);
    setStepIndex(0);
    setStepElapsedMs(0);
    setPhase('PLAYING');
  }, []);

  const handleReplaySameSceneNewGenre = useCallback(() => {
    soundFx.playGenre();
    setActiveModal('none');
    setPeekOpen(false);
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
    if (stepIndex < stageSteps.length - 1) {
      soundFx.playCard();
      setStepIndex((i) => i + 1);
      setStepElapsedMs(0);
    } else if (genreRound === 0) {
      soundFx.playGenre();
      setPeekOpen(false);
      const nextGenre = pickDifferentGenre();
      setActiveGenre(nextGenre);
      setPhase('GENRE_BRIEFING');
    } else {
      void finishStage();
    }
  }, [stepIndex, stageSteps.length, genreRound, pickDifferentGenre, finishStage]);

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
    if (phase !== 'PLAYING' || flowMode !== 'auto' || peekOpen) return;
    const interval = window.setInterval(() => {
      setStepElapsedMs((prev) => Math.min(stepDurationMs, prev + 100));
    }, 100);
    return () => window.clearInterval(interval);
  }, [phase, flowMode, peekOpen, stepDurationMs]);

  useEffect(() => {
    if (phase === 'PLAYING' && flowMode === 'auto' && !peekOpen && stepElapsedMs >= stepDurationMs) {
      handleNextStep();
    }
  }, [phase, flowMode, peekOpen, stepElapsedMs, stepDurationMs, handleNextStep]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');
      if (isTyping) return;

      if (peekOpen && (e.code === 'Escape' || e.key === 'd' || e.key === 'D')) {
        e.preventDefault();
        setPeekOpen(false);
        return;
      }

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
        if (e.key === 'd' || e.key === 'D') {
          e.preventDefault();
          setPeekOpen((p) => !p);
        } else if (e.code === 'Space' || e.code === 'ArrowRight') {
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
    peekOpen,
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
    (title: string, text: string) => {
      setCustomScenarios((prev) => [
        {
          title,
          text,
          soloText: text,
          roles: ['1. Oyuncu', '2. Oyuncu', '3. Oyuncu', '4. Oyuncu'],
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
      {/* Minimal Top Bar */}
      <header className="w-full max-w-[500px] 2xl:max-w-[620px] mx-auto flex items-center justify-between mb-6 sm:mb-8">
        <h1 className="font-display font-extrabold text-[22px] sm:text-[26px] 2xl:text-[32px] tracking-tight text-[#ffd426]">
          LAF SENDE
        </h1>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveModal('howto')}
            aria-label="Nasıl oynanır?"
            className="h-10 2xl:h-12 px-3.5 rounded-xl bg-white/[0.1] hover:bg-white/[0.18] text-white text-[13px] 2xl:text-[15px] font-bold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426] whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Nasıl?</span>
          </button>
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
            onClick={handleToggleFullscreen}
            aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
            title="Tam ekran"
            className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/80 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd426]"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Centered Setup */}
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
        steps={stageSteps}
        scenario={stageScenario}
        assignedRoles={assignedRoles}
        playerEmotions={playerEmotions}
        genreRound={genreRound}
        activeGenre={activeGenre}
        peekOpen={peekOpen}
        onTogglePeek={() => setPeekOpen((p) => !p)}
        onRerollEmotion={handleRerollEmotion}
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
