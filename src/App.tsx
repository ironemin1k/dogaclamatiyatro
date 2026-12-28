import { HelpCircle, Maximize2, Minimize2, Plus } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { soundFx } from './audio/audioEngine';
import { micRecorder } from './audio/micRecorder';
import { DeckPanel } from './components/DeckPanel';
import { Modals } from './components/Modals';
import { StageOverlay } from './components/StageOverlay';
import { Toast } from './components/Toast';
import {
  buildRadioSchedule,
  dealContrastingEmotions,
  DIRECTOR_CUES,
  EMOTIONS,
  GENRES,
  getBriefingDurationMs,
  getStepDurationMs,
  getTotalCardCount,
  getTotalRadioTurns,
  RADIO_STATIONS,
  RADIO_TOPICS,
  SCENARIOS,
  SECRET_QUIRKS,
  shuffleArray,
  WORDS,
} from './data/gameData';
import type {
  FlowMode,
  GameMode,
  GenreItem,
  ModalType,
  PlayerCount,
  RadioStationItem,
  RecordingResult,
  ScenarioItem,
  SpeedSetting,
  StagePhase,
  StageStep,
  ToastMessage,
  TurnsPerPlayer,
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

function normalizeFourRoles(roles?: string[]): [string, string, string, string] {
  const defaults: [string, string, string, string] = [
    '1. Oyuncu',
    '2. Oyuncu',
    '3. Oyuncu',
    '4. Oyuncu',
  ];
  if (!Array.isArray(roles) || roles.length === 0) return defaults;
  return [
    roles[0] ?? defaults[0],
    roles[1] ?? defaults[1],
    roles[2] ?? defaults[2],
    roles[3] ?? defaults[3],
  ];
}

export default function App() {
  // Setup preferences
  const [mode, setMode] = useState<GameMode>('sahne');
  const [playerCount, setPlayerCount] = useState<PlayerCount>(2);
  const [turnsPerPlayer, setTurnsPerPlayer] = useState<TurnsPerPlayer>(3);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [flowMode, setFlowMode] = useState<FlowMode>('manual');
  const [speed, setSpeed] = useState<SpeedSetting>('normal');
  const [recEnabled, setRecEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Persisted user collections
  const [customWords, setCustomWords] = useState<string[]>(() => {
    const saved = readStorageJson<string[]>('ls_custom_words', []);
    return Array.isArray(saved) ? saved : [];
  });

  const [customScenarios, setCustomScenarios] = useState<ScenarioItem[]>(() => {
    const saved = readStorageJson<
      Array<{ title?: string; role?: string; text?: string; soloText?: string; roles?: string[] }>
    >('ls_custom_scenarios', []);
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((sc) => typeof sc.text === 'string' && sc.text.trim().length > 0)
      .map((sc) => ({
        title: sc.title ?? sc.role ?? 'Özel Durum',
        text: sc.text as string,
        soloText: sc.soloText ?? (sc.text as string),
        roles: normalizeFourRoles(sc.roles),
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
  const [playerQuirks, setPlayerQuirks] = useState<string[]>([]);
  const [radioTopic, setRadioTopic] = useState('');
  const [radioStartWord, setRadioStartWord] = useState('');
  const [radioStations, setRadioStations] = useState<RadioStationItem[]>([]);
  const [genreRound, setGenreRound] = useState(0);
  const [activeGenre, setActiveGenre] = useState<GenreItem | null>(null);
  const [peekOpen, setPeekOpen] = useState(false);
  const [secretPeekOpen, setSecretPeekOpen] = useState(false);
  const [briefingElapsedMs, setBriefingElapsedMs] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [stepElapsedMs, setStepElapsedMs] = useState(0);
  const [isRecordingLive, setIsRecordingLive] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [recordingResult, setRecordingResult] = useState<RecordingResult | null>(null);

  const lastScenarioTitleRef = useRef<string | null>(null);
  const lastGenreIdRef = useRef<string | null>(null);
  const lastRadioTopicRef = useRef<string | null>(null);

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
      nav.wakeLock
        .request('screen')
        .then((lock) => {
          wakeLock = lock;
        })
        .catch(() => {});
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
  const baseStepDurationMs = useMemo(() => getStepDurationMs(speed), [speed]);
  const briefingDurationMs = useMemo(() => getBriefingDurationMs(speed), [speed]);

  // In 'radyo' mode, each step has its own random 3–15s duration!
  const currentStepDurationMs =
    mode === 'radyo'
      ? (stageSteps[stepIndex]?.durationMs ?? 8000)
      : baseStepDurationMs;

  const isAutoStepping = mode === 'radyo' || flowMode === 'auto';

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
    setSecretPeekOpen(false);
    setPhase('SUMMARY');
    setIsRecordingLive(false);
    setMicLevel(0);
    const rec = await micRecorder.stopRecording();
    setRecordingResult(rec);
    setActiveModal('summary');
  }, []);

  const pickDifferentGenre = useCallback((excludeId?: string | null): GenreItem => {
    const blocked = excludeId ?? lastGenreIdRef.current;
    const candidates = blocked ? GENRES.filter((g) => g.id !== blocked) : GENRES;
    const chosen = shuffleArray(candidates)[0] ?? GENRES[0];
    lastGenreIdRef.current = chosen.id;
    return chosen;
  }, []);

  const pickDifferentRadioTopic = useCallback((excludeTopic?: string | null): string => {
    const blocked = excludeTopic ?? lastRadioTopicRef.current;
    const candidates =
      blocked && RADIO_TOPICS.length > 1
        ? RADIO_TOPICS.filter((t) => t !== blocked)
        : RADIO_TOPICS;
    const chosen = shuffleArray(candidates)[0] ?? RADIO_TOPICS[0];
    lastRadioTopicRef.current = chosen;
    return chosen;
  }, []);

  const launchRound = useCallback(
    async (keepRadioTopic = false) => {
      soundFx.playStart();
      setActiveModal('none');
      setPeekOpen(false);
      setSecretPeekOpen(false);
      setRecordingResult(null);

      if (mode === 'radyo') {
        const topic = keepRadioTopic && radioTopic ? radioTopic : pickDifferentRadioTopic();
        setRadioTopic(topic);

        const startWord = shuffleArray(allWords)[0] ?? 'şemsiye';
        setRadioStartWord(startWord);

        const stationCount = playerCount === 1 ? 4 : playerCount;
        setRadioStations(shuffleArray(RADIO_STATIONS).slice(0, stationCount));

        const totalRadioTurns = getTotalRadioTurns(playerCount, turnsPerPlayer);
        const schedule = buildRadioSchedule(stationCount, totalRadioTurns);
        setStageSteps(
          schedule.map((item) => ({
            word: startWord,
            speakerIdx: item.speakerIdx,
            durationMs: item.durationMs,
          }))
        );
      } else {
        const candidates =
          allScenarios.length > 1 && lastScenarioTitleRef.current
            ? allScenarios.filter((s) => s.title !== lastScenarioTitleRef.current)
            : allScenarios;
        const pickedScenario = shuffleArray(candidates)[0];
        lastScenarioTitleRef.current = pickedScenario.title;
        setStageScenario(pickedScenario);

        setAssignedRoles(pickedScenario.roles.slice(0, playerCount));
        setPlayerEmotions(dealContrastingEmotions(playerCount));
        setPlayerQuirks(shuffleArray(SECRET_QUIRKS).slice(0, playerCount));

        const totalCards = getTotalCardCount(playerCount, turnsPerPlayer);
        const pickedWords = shuffleArray(allWords).slice(0, totalCards);
        const directorPool = shuffleArray(DIRECTOR_CUES);
        const openingTurns = playerCount === 1 ? 1 : playerCount;

        const builtSteps: StageStep[] = pickedWords.map((word, idx) => ({
          word,
          directorCue:
            mode === 'yonetmen' && idx >= openingTurns
              ? directorPool[(idx - openingTurns) % directorPool.length]
              : undefined,
        }));
        setStageSteps(builtSteps);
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
    },
    [
      allScenarios,
      allWords,
      mode,
      pickDifferentRadioTopic,
      playerCount,
      radioTopic,
      recEnabled,
      turnsPerPlayer,
    ]
  );

  const handleConfirmBriefing = useCallback(() => {
    if (mode === 'radyo') {
      soundFx.playRadioZap();
    } else {
      soundFx.playStart();
    }
    setPeekOpen(false);
    setSecretPeekOpen(false);
    setStepIndex(0);
    setStepElapsedMs(0);
    setPhase('PLAYING');
  }, [mode]);

  const handleShuffleGenre = useCallback(() => {
    soundFx.playCard();
    setActiveGenre((prev) => pickDifferentGenre(prev?.id));
  }, [pickDifferentGenre]);

  const handleRerollEmotion = useCallback((playerIdx: number) => {
    soundFx.playCard();
    setPlayerEmotions((prev) => {
      const used = new Set(prev);
      const pool = EMOTIONS.map((e) => e.label).filter((l) => !used.has(l));
      const next = shuffleArray(pool)[0] ?? EMOTIONS[0].label;
      return prev.map((em, i) => (i === playerIdx ? next : em));
    });
  }, []);

  const handleRerollQuirk = useCallback((playerIdx: number) => {
    soundFx.playCard();
    setPlayerQuirks((prev) => {
      const used = new Set(prev);
      const pool = SECRET_QUIRKS.filter((q) => !used.has(q));
      const next = shuffleArray(pool)[0] ?? SECRET_QUIRKS[0];
      return prev.map((q, i) => (i === playerIdx ? next : q));
    });
  }, []);

  const handleRerollStation = useCallback((stationIdx: number) => {
    soundFx.playCard();
    setRadioStations((prev) => {
      const used = new Set(prev.map((s) => s.id));
      const pool = RADIO_STATIONS.filter((s) => !used.has(s.id));
      const next = shuffleArray(pool)[0] ?? RADIO_STATIONS[0];
      return prev.map((st, i) => (i === stationIdx ? next : st));
    });
  }, []);

  const handleRerollRadioTopic = useCallback(() => {
    soundFx.playCard();
    setRadioTopic((prev) => pickDifferentRadioTopic(prev));
  }, [pickDifferentRadioTopic]);

  const handleStartGenreReplay = useCallback(() => {
    soundFx.playStart();
    setPeekOpen(false);
    setSecretPeekOpen(false);
    setGenreRound((r) => r + 1);
    setStepIndex(0);
    setStepElapsedMs(0);
    setPhase('PLAYING');
  }, []);

  const handleReplaySameSceneNewGenre = useCallback(() => {
    soundFx.playGenre();
    setActiveModal('none');
    setPeekOpen(false);
    setSecretPeekOpen(false);
    const nextGenre = pickDifferentGenre(activeGenre?.id);
    setActiveGenre(nextGenre);
    setPhase('GENRE_BRIEFING');
  }, [activeGenre, pickDifferentGenre]);

  useEffect(() => {
    if (
      phase !== 'BRIEFING' ||
      flowMode !== 'auto' ||
      mode === 'radyo' ||
      (mode === 'gizli' && playerCount > 1)
    ) {
      return;
    }
    const interval = window.setInterval(() => {
      setBriefingElapsedMs((prev) => Math.min(briefingDurationMs, prev + 100));
    }, 100);
    return () => window.clearInterval(interval);
  }, [phase, flowMode, mode, playerCount, briefingDurationMs]);

  useEffect(() => {
    if (
      phase === 'BRIEFING' &&
      flowMode === 'auto' &&
      mode !== 'radyo' &&
      !(mode === 'gizli' && playerCount > 1) &&
      briefingElapsedMs >= briefingDurationMs
    ) {
      handleConfirmBriefing();
    }
  }, [phase, flowMode, mode, playerCount, briefingElapsedMs, briefingDurationMs, handleConfirmBriefing]);

  const handleNextStep = useCallback(() => {
    if (stepIndex < stageSteps.length - 1) {
      if (mode === 'radyo') {
        soundFx.playRadioZap();
      } else {
        soundFx.playCard();
      }
      setStepIndex((i) => i + 1);
      setStepElapsedMs(0);
    } else if (mode === 'sahne' && genreRound === 0) {
      soundFx.playGenre();
      setPeekOpen(false);
      setSecretPeekOpen(false);
      const nextGenre = pickDifferentGenre();
      setActiveGenre(nextGenre);
      setPhase('GENRE_BRIEFING');
    } else {
      void finishStage();
    }
  }, [stepIndex, stageSteps.length, mode, genreRound, pickDifferentGenre, finishStage]);

  const handlePrevStep = useCallback(() => {
    if (mode === 'radyo') return;
    if (stepIndex > 0) {
      soundFx.playBack();
      setStepIndex((i) => i - 1);
      setStepElapsedMs(0);
    }
  }, [mode, stepIndex]);

  const handleJumpToStep = useCallback(
    (idx: number) => {
      if (mode === 'radyo') return;
      soundFx.playCard();
      setStepIndex(idx);
      setStepElapsedMs(0);
    },
    [mode]
  );

  const handlePauseToggle = useCallback(() => {
    soundFx.playBack();
    setPhase((p) => (p === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
  }, []);

  useEffect(() => {
    if (phase !== 'PLAYING' || !isAutoStepping || peekOpen || secretPeekOpen) return;
    const interval = window.setInterval(() => {
      setStepElapsedMs((prev) => Math.min(currentStepDurationMs, prev + 100));
    }, 100);
    return () => window.clearInterval(interval);
  }, [phase, isAutoStepping, peekOpen, secretPeekOpen, currentStepDurationMs]);

  useEffect(() => {
    if (
      phase === 'PLAYING' &&
      isAutoStepping &&
      !peekOpen &&
      !secretPeekOpen &&
      stepElapsedMs >= currentStepDurationMs
    ) {
      handleNextStep();
    }
  }, [
    phase,
    isAutoStepping,
    peekOpen,
    secretPeekOpen,
    stepElapsedMs,
    currentStepDurationMs,
    handleNextStep,
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');
      if (isTyping) return;

      if (secretPeekOpen && (e.code === 'Escape' || e.key === 'g' || e.key === 'G')) {
        e.preventDefault();
        setSecretPeekOpen(false);
        return;
      }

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
        } else if ((e.key === 'g' || e.key === 'G') && mode === 'gizli' && playerCount > 1) {
          e.preventDefault();
          setSecretPeekOpen((p) => !p);
        } else if (e.code === 'Space' || e.code === 'ArrowRight') {
          if (e.code === 'Space' && target?.tagName === 'BUTTON') return;
          e.preventDefault();
          handleNextStep();
        } else if (e.code === 'ArrowLeft' && mode !== 'radyo') {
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
    mode,
    playerCount,
    peekOpen,
    secretPeekOpen,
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
      <header className="w-full max-w-[540px] 2xl:max-w-[680px] mx-auto flex items-center justify-between mb-6 sm:mb-8">
        <h1 className="font-display font-extrabold text-[22px] sm:text-[26px] 2xl:text-[32px] tracking-tight text-[#f5b727]">
          LAF SENDE
        </h1>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveModal('howto')}
            aria-label="Nasıl oynanır?"
            className="h-10 2xl:h-12 px-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white text-[13px] 2xl:text-[15px] font-bold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727] whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Nasıl?</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('custom')}
            aria-label="Kart ekle"
            title="Kendi kartını ekle"
            className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/[0.07] hover:bg-white/[0.15] text-white/80 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727]"
          >
            <Plus className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
            title="Tam ekran"
            className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/[0.07] hover:bg-white/[0.15] text-white/80 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727]"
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
          turnsPerPlayer={turnsPerPlayer}
          onTurnsPerPlayerChange={setTurnsPerPlayer}
          flowMode={flowMode}
          onFlowModeChange={setFlowMode}
          speed={speed}
          onSpeedChange={setSpeed}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          recEnabled={recEnabled}
          onToggleRec={() => void handleToggleRecPref()}
          onStart={() => void launchRound(false)}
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
        playerQuirks={playerQuirks}
        radioTopic={radioTopic}
        radioStartWord={radioStartWord}
        radioStations={radioStations}
        genreRound={genreRound}
        activeGenre={activeGenre}
        peekOpen={peekOpen}
        onTogglePeek={() => {
          setSecretPeekOpen(false);
          setPeekOpen((p) => !p);
        }}
        secretPeekOpen={secretPeekOpen}
        onToggleSecretPeek={() => {
          setPeekOpen(false);
          setSecretPeekOpen((p) => !p);
        }}
        onRerollEmotion={handleRerollEmotion}
        onRerollQuirk={handleRerollQuirk}
        onRerollStation={handleRerollStation}
        onRerollRadioTopic={handleRerollRadioTopic}
        briefingElapsedMs={briefingElapsedMs}
        briefingDurationMs={briefingDurationMs}
        stepIndex={stepIndex}
        stepElapsedMs={stepElapsedMs}
        stepDurationMs={currentStepDurationMs}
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
        playerCount={playerCount}
        assignedRoles={assignedRoles}
        playerQuirks={playerQuirks}
        radioTopic={radioTopic}
        lastGenre={activeGenre}
        recording={recordingResult}
        onPlayAgain={() => void launchRound(false)}
        onReplayWithNewGenre={handleReplaySameSceneNewGenre}
        onReplaySameRadioTopic={() => void launchRound(true)}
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
