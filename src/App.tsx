import { HelpCircle, LogIn, Maximize2, Minimize2, Plus } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { soundFx } from './audio/audioEngine';
import { micRecorder } from './audio/micRecorder';
import { DeckPanel } from './components/DeckPanel';
import { GuestApp } from './components/GuestApp';
import { Modals } from './components/Modals';
import { PlayerStage } from './components/PlayerStage';
import { HostLobby, JoinDialog } from './components/RoomLobby';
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
  getTurnOwner,
  RADIO_STATIONS,
  RADIO_TOPICS,
  SCENARIOS,
  SECRET_QUIRKS,
  shuffleArray,
  WORDS,
} from './data/gameData';
import { HOST_CLIENT_ID, normalizeRoomCode, RoomHost } from './net/room';
import type { HostStatus } from './net/room';
import type {
  FlowMode,
  GameMode,
  GenreItem,
  ModalType,
  PlayerCount,
  RadioStationItem,
  RecordingResult,
  RoomAction,
  RoomPlayer,
  RoomSnapshot,
  ScenarioItem,
  SpeedSetting,
  StagePhase,
  StageStep,
  ToastMessage,
  TurnsPerPlayer,
} from './types/game';

const INITIAL_ROOM_PLAYERS: RoomPlayer[] = [{ clientId: HOST_CLIENT_ID, connected: true }];

function clampPlayerCount(n: number): PlayerCount {
  return Math.max(1, Math.min(4, n)) as PlayerCount;
}

function readRoomCodeFromUrl(): string | null {
  try {
    const raw = new URLSearchParams(window.location.search).get('oda');
    const code = raw ? normalizeRoomCode(raw) : '';
    return code.length === 4 ? code : null;
  } catch {
    return null;
  }
}

/** Kök: URL'de ?oda=KOD varsa misafir telefon, yoksa normal (oda sahibi / tek ekran) uygulama. */
export default function App() {
  const [guestCode, setGuestCode] = useState<string | null>(() => readRoomCodeFromUrl());

  const leaveRoom = useCallback(() => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('oda');
      window.history.replaceState(null, '', url.toString());
    } catch {
      /* yoksay */
    }
    setGuestCode(null);
  }, []);

  const joinRoom = useCallback((code: string) => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('oda', code);
      window.history.replaceState(null, '', url.toString());
    } catch {
      /* yoksay */
    }
    soundFx.playCard();
    setGuestCode(code);
  }, []);

  if (guestCode) return <GuestApp key={guestCode} code={guestCode} onLeave={leaveRoom} />;
  return <HostApp onJoinRoom={joinRoom} />;
}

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

function HostApp({ onJoinRoom }: { onJoinRoom: (code: string) => void }) {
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

  // Çok telefonlu oda (bu telefon oda sahibi)
  const [multiEnabled, setMultiEnabled] = useState(false);
  const [roomAttempt, setRoomAttempt] = useState(0);
  const [roomCode, setRoomCode] = useState('');
  const [roomStatus, setRoomStatus] = useState<HostStatus | 'off'>('off');
  const [roomPlayers, setRoomPlayers] = useState<RoomPlayer[]>(INITIAL_ROOM_PLAYERS);
  const [readySeats, setReadySeats] = useState<number[]>([]);
  const [joinOpen, setJoinOpen] = useState(false);
  const roomHostRef = useRef<RoomHost | null>(null);
  const roomActionRef = useRef<(clientId: string, action: RoomAction) => void>(() => {});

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
    let cancelled = false;
    const shouldLock =
      multiEnabled || phase === 'BRIEFING' || phase === 'GENRE_BRIEFING' || phase === 'PLAYING';
    if (shouldLock && 'wakeLock' in navigator) {
      const nav = navigator as unknown as {
        wakeLock: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
      };
      nav.wakeLock
        .request('screen')
        .then((lock) => {
          if (cancelled) void lock.release().catch(() => {});
          else wakeLock = lock;
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
      if (wakeLock) void wakeLock.release().catch(() => {});
    };
  }, [phase, multiEnabled]);

  // Oda sahibi bağlantısını aç / kapat
  useEffect(() => {
    if (!multiEnabled) return;
    const host = new RoomHost({
      onStatus: (status, code) => {
        setRoomStatus(status);
        setRoomCode(code);
      },
      onPlayersChange: (players) => setRoomPlayers(players),
      onAction: (clientId, action) => roomActionRef.current(clientId, action),
    });
    roomHostRef.current = host;
    host.start();
    return () => {
      host.destroy();
      roomHostRef.current = null;
      setRoomStatus('off');
      setRoomCode('');
      setRoomPlayers(INITIAL_ROOM_PLAYERS);
    };
  }, [multiEnabled, roomAttempt]);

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
      const count = multiEnabled ? clampPlayerCount(roomPlayers.length) : playerCount;
      if (multiEnabled) {
        if (roomPlayers.length < 2) return;
        setPlayerCount(count);
      }

      soundFx.playStart();
      setActiveModal('none');
      setPeekOpen(false);
      setSecretPeekOpen(false);
      setRecordingResult(null);
      setReadySeats([]);

      if (mode === 'radyo') {
        const topic = keepRadioTopic && radioTopic ? radioTopic : pickDifferentRadioTopic();
        setRadioTopic(topic);

        const startWord = shuffleArray(allWords)[0] ?? 'şemsiye';
        setRadioStartWord(startWord);

        const stationCount = count === 1 ? 4 : count;
        setRadioStations(shuffleArray(RADIO_STATIONS).slice(0, stationCount));

        const totalRadioTurns = getTotalRadioTurns(count, turnsPerPlayer);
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

        setAssignedRoles(pickedScenario.roles.slice(0, count));
        setPlayerEmotions(dealContrastingEmotions(count));
        setPlayerQuirks(shuffleArray(SECRET_QUIRKS).slice(0, count));

        const totalCards = getTotalCardCount(count, turnsPerPlayer);
        const pickedWords = shuffleArray(allWords).slice(0, totalCards);
        const directorPool = shuffleArray(DIRECTOR_CUES);
        const openingTurns = count === 1 ? 1 : count;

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
      multiEnabled,
      pickDifferentRadioTopic,
      playerCount,
      radioTopic,
      recEnabled,
      roomPlayers.length,
      turnsPerPlayer,
    ]
  );

  const handleConfirmBriefing = useCallback(() => {
    if (!multiEnabled) {
      if (mode === 'radyo') {
        soundFx.playRadioZap();
      } else {
        soundFx.playStart();
      }
    }
    setPeekOpen(false);
    setSecretPeekOpen(false);
    setReadySeats([]);
    setStepIndex(0);
    setStepElapsedMs(0);
    setPhase('PLAYING');
  }, [mode, multiEnabled]);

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
    if (!multiEnabled) soundFx.playStart();
    setPeekOpen(false);
    setSecretPeekOpen(false);
    setReadySeats([]);
    setGenreRound((r) => r + 1);
    setStepIndex(0);
    setStepElapsedMs(0);
    setPhase('PLAYING');
  }, [multiEnabled]);

  const handleReplaySameSceneNewGenre = useCallback(() => {
    soundFx.playGenre();
    setActiveModal('none');
    setPeekOpen(false);
    setSecretPeekOpen(false);
    setReadySeats([]);
    const nextGenre = pickDifferentGenre(activeGenre?.id);
    setActiveGenre(nextGenre);
    setPhase('GENRE_BRIEFING');
  }, [activeGenre, pickDifferentGenre]);

  const markSeatReady = useCallback(
    (seat: number) => {
      if (phase !== 'BRIEFING' && phase !== 'GENRE_BRIEFING') return;
      setReadySeats((prev) => (prev.includes(seat) ? prev : [...prev, seat]));
    },
    [phase]
  );

  // Çok telefonlu modda herkes "Anladım / Hazırım" deyince otomatik başla
  useEffect(() => {
    if (!multiEnabled) return;
    if (phase !== 'BRIEFING' && phase !== 'GENRE_BRIEFING') return;
    const allReady = Array.from({ length: playerCount }, (_, i) => i).every((i) =>
      readySeats.includes(i)
    );
    if (!allReady) return;
    if (phase === 'BRIEFING') handleConfirmBriefing();
    else handleStartGenreReplay();
  }, [multiEnabled, phase, readySeats, playerCount, handleConfirmBriefing, handleStartGenreReplay]);

  useEffect(() => {
    if (
      multiEnabled ||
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
  }, [multiEnabled, phase, flowMode, mode, playerCount, briefingDurationMs]);

  useEffect(() => {
    if (
      !multiEnabled &&
      phase === 'BRIEFING' &&
      flowMode === 'auto' &&
      mode !== 'radyo' &&
      !(mode === 'gizli' && playerCount > 1) &&
      briefingElapsedMs >= briefingDurationMs
    ) {
      handleConfirmBriefing();
    }
  }, [
    multiEnabled,
    phase,
    flowMode,
    mode,
    playerCount,
    briefingElapsedMs,
    briefingDurationMs,
    handleConfirmBriefing,
  ]);

  const handleNextStep = useCallback(() => {
    if (stepIndex < stageSteps.length - 1) {
      if (!multiEnabled) {
        if (mode === 'radyo') {
          soundFx.playRadioZap();
        } else {
          soundFx.playCard();
        }
      }
      setStepIndex((i) => i + 1);
      setStepElapsedMs(0);
    } else if (mode === 'sahne' && genreRound === 0) {
      soundFx.playGenre();
      setPeekOpen(false);
      setSecretPeekOpen(false);
      setReadySeats([]);
      const nextGenre = pickDifferentGenre();
      setActiveGenre(nextGenre);
      setPhase('GENRE_BRIEFING');
    } else {
      void finishStage();
    }
  }, [stepIndex, stageSteps.length, mode, multiEnabled, genreRound, pickDifferentGenre, finishStage]);

  const roomSnapshot: RoomSnapshot = useMemo(
    () => ({
      players: roomPlayers,
      phase,
      mode,
      playerCount:
        multiEnabled && phase === 'SETUP' ? clampPlayerCount(roomPlayers.length) : playerCount,
      steps: stageSteps,
      stepIndex,
      scenario: stageScenario,
      assignedRoles,
      playerEmotions,
      playerQuirks,
      radioTopic,
      radioStartWord,
      radioStations,
      genreRound,
      activeGenre,
      readySeats,
    }),
    [
      roomPlayers,
      phase,
      mode,
      multiEnabled,
      playerCount,
      stageSteps,
      stepIndex,
      stageScenario,
      assignedRoles,
      playerEmotions,
      playerQuirks,
      radioTopic,
      radioStartWord,
      radioStations,
      genreRound,
      activeGenre,
      readySeats,
    ]
  );

  // Her durum değişikliğinde tüm misafir telefonlara anlık yay
  useEffect(() => {
    if (!multiEnabled) return;
    roomHostRef.current?.broadcast(roomSnapshot);
  }, [multiEnabled, roomSnapshot]);

  // Misafir telefonlardan gelen hamleleri doğrula ve uygula
  useEffect(() => {
    roomActionRef.current = (clientId: string, action: RoomAction) => {
      const seat = roomPlayers.findIndex((p) => p.clientId === clientId);
      if (seat < 0 || seat >= playerCount) return;

      if (action.type === 'ready') {
        markSeatReady(seat);
      } else if (action.type === 'next') {
        if (
          phase === 'PLAYING' &&
          mode !== 'radyo' &&
          action.at === stepIndex &&
          getTurnOwner(mode, playerCount, stageSteps, stepIndex) === seat
        ) {
          handleNextStep();
        }
      } else if (action.type === 'rerollEmotion') {
        if (phase === 'BRIEFING' && !readySeats.includes(seat)) handleRerollEmotion(seat);
      } else if (action.type === 'rerollQuirk') {
        if (phase === 'BRIEFING' && !readySeats.includes(seat)) handleRerollQuirk(seat);
      } else if (action.type === 'rerollStation') {
        if (phase === 'BRIEFING' && !readySeats.includes(seat)) handleRerollStation(seat);
      }
    };
  }, [
    roomPlayers,
    playerCount,
    phase,
    mode,
    stepIndex,
    stageSteps,
    readySeats,
    markSeatReady,
    handleNextStep,
    handleRerollEmotion,
    handleRerollQuirk,
    handleRerollStation,
  ]);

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

      if (joinOpen && e.code === 'Escape') {
        e.preventDefault();
        setJoinOpen(false);
        return;
      }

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
          if (multiEnabled) markSeatReady(0);
          else handleConfirmBriefing();
        } else if (e.code === 'Escape' || e.code === 'BrowserBack') {
          e.preventDefault();
          void finishStage();
        }
      } else if (phase === 'GENRE_BRIEFING') {
        if (e.code === 'Enter' || e.code === 'Space') {
          if (target?.tagName === 'BUTTON') return;
          e.preventDefault();
          if (multiEnabled) markSeatReady(0);
          else handleStartGenreReplay();
        } else if (e.code === 'Escape' || e.code === 'BrowserBack') {
          e.preventDefault();
          void finishStage();
        }
      } else if (phase === 'PLAYING' || phase === 'PAUSED') {
        if (!multiEnabled && (e.key === 'd' || e.key === 'D')) {
          e.preventDefault();
          setPeekOpen((p) => !p);
        } else if (
          !multiEnabled &&
          (e.key === 'g' || e.key === 'G') &&
          mode === 'gizli' &&
          playerCount > 1
        ) {
          e.preventDefault();
          setSecretPeekOpen((p) => !p);
        } else if (e.code === 'Space' || e.code === 'ArrowRight') {
          if (e.code === 'Space' && target?.tagName === 'BUTTON') return;
          e.preventDefault();
          handleNextStep();
        } else if (!multiEnabled && e.code === 'ArrowLeft' && mode !== 'radyo') {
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
    multiEnabled,
    joinOpen,
    playerCount,
    peekOpen,
    secretPeekOpen,
    activeModal,
    markSeatReady,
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

  const effectiveMenuCount: PlayerCount = multiEnabled
    ? clampPlayerCount(Math.max(2, roomPlayers.length))
    : playerCount;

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
            onClick={() => setJoinOpen(true)}
            aria-label="Odaya katıl"
            className="h-10 2xl:h-12 px-3.5 rounded-xl bg-[#29c5f6]/18 hover:bg-[#29c5f6]/30 border border-[#29c5f6]/40 text-[#29c5f6] text-[13px] 2xl:text-[15px] font-bold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f5b727] whitespace-nowrap"
          >
            <LogIn className="w-4 h-4 shrink-0" />
            <span>Katıl</span>
          </button>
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
          playerCount={effectiveMenuCount}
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
          multiEnabled={multiEnabled}
          onMultiChange={setMultiEnabled}
          lobby={
            <HostLobby
              code={roomCode}
              status={roomStatus}
              players={roomPlayers}
              onRemovePlayer={(id) => roomHostRef.current?.removePlayer(id)}
              onRetry={() => setRoomAttempt((a) => a + 1)}
            />
          }
          startDisabled={multiEnabled && roomPlayers.length < 2}
          startHint={
            multiEnabled && roomPlayers.length < 2
              ? 'Başlamak için en az 1 kişi daha odaya katılmalı.'
              : undefined
          }
        />
      </main>

      {/* Fullscreen Stage: Multi-phone personal stage vs Single-screen shared stage */}
      {multiEnabled ? (
        <PlayerStage
          snapshot={roomSnapshot}
          seat={0}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onReady={() => markSeatReady(0)}
          onNext={(at) => {
            if (at === stepIndex) handleNextStep();
          }}
          onRerollEmotion={() => handleRerollEmotion(0)}
          onRerollQuirk={() => handleRerollQuirk(0)}
          onRerollStation={() => handleRerollStation(0)}
          host={{
            onPauseToggle: handlePauseToggle,
            onFinish: () => void finishStage(),
            onForceStart: () => {
              if (phase === 'GENRE_BRIEFING') handleStartGenreReplay();
              else handleConfirmBriefing();
            },
            onForceNext: handleNextStep,
            onShuffleGenre: handleShuffleGenre,
            onRerollTopic: handleRerollRadioTopic,
          }}
        />
      ) : (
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
      )}

      {/* Join Room Dialog */}
      <JoinDialog
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        onJoin={(code) => {
          setJoinOpen(false);
          onJoinRoom(code);
        }}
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
