import {
  Check,
  ChevronRight,
  Eye,
  Pause,
  Play,
  RefreshCw,
  Shuffle,
  SkipForward,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { soundFx } from '../audio/audioEngine';
import { getTurnOwner, PLAYER_THEMES } from '../data/gameData';
import type { RoomSnapshot } from '../types/game';

export interface HostStageControls {
  onPauseToggle: () => void;
  onFinish: () => void;
  onForceStart: () => void;
  onForceNext: () => void;
  onShuffleGenre: () => void;
  onRerollTopic: () => void;
}

interface PlayerStageProps {
  snapshot: RoomSnapshot;
  seat: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReady: () => void;
  onNext: (at: number) => void;
  onRerollEmotion: () => void;
  onRerollQuirk: () => void;
  onRerollStation: () => void;
  /** Sadece oda sahibinin telefonunda verilir */
  host?: HostStageControls;
  /** Sadece misafirlerde: odadan çık */
  onLeave?: () => void;
}

function seatTheme(idx: number) {
  return PLAYER_THEMES[(Math.max(0, Math.min(3, idx)) as 0 | 1 | 2 | 3)];
}

/**
 * Çok telefonlu modda HER OYUNCUNUN KENDİ TELEFONUNDA gördüğü sade sahne.
 * - Sıra sendeyse: kelimen, tavrın ve "Sıradaki" butonu.
 * - Sıra başkasındaysa: sadece kimde olduğu (rol adı + renk).
 * - Kendi rolün / yönelimin "Rolüm" penceresinde gizli durur.
 */
export function PlayerStage({
  snapshot,
  seat,
  soundEnabled,
  onToggleSound,
  onReady,
  onNext,
  onRerollEmotion,
  onRerollQuirk,
  onRerollStation,
  host,
  onLeave,
}: PlayerStageProps) {
  const [roleOpen, setRoleOpen] = useState(false);
  const {
    phase,
    mode,
    playerCount,
    steps,
    stepIndex,
    scenario,
    assignedRoles,
    playerEmotions,
    playerQuirks,
    radioTopic,
    radioStartWord,
    radioStations,
    genreRound,
    activeGenre,
    readySeats,
    players,
  } = snapshot;

  const isPlayingOrPaused = phase === 'PLAYING' || phase === 'PAUSED';
  const owner = getTurnOwner(mode, playerCount, steps, stepIndex);
  const isMyTurn = isPlayingOrPaused && owner === seat;
  const myTheme = seatTheme(seat);
  const ownerTheme = seatTheme(owner);
  const currentStep = steps[stepIndex];
  const isLastStep = stepIndex >= steps.length - 1;
  const isGenreRound = mode === 'sahne' && genreRound > 0 && activeGenre !== null;
  const myRole = assignedRoles[seat] ?? `${seat + 1}. Oyuncu`;
  const myEmotion = playerEmotions[seat] ?? '';
  const myQuirk = playerQuirks[seat] ?? '';
  const myStation = radioStations[seat];
  const iAmReady = readySeats.includes(seat);
  const readyCount = Array.from({ length: playerCount }, (_, i) => i).filter((i) =>
    readySeats.includes(i)
  ).length;

  // Sıra bana geçince telefonu titret + kısa ses
  const lastBuzzRef = useRef<string>('');
  useEffect(() => {
    if (phase !== 'PLAYING' || !isMyTurn) return;
    const key = `${genreRound}-${stepIndex}`;
    if (lastBuzzRef.current === key) return;
    lastBuzzRef.current = key;
    try {
      navigator.vibrate?.(mode === 'radyo' ? [90, 50, 90] : 140);
    } catch {
      /* yoksay */
    }
    if (mode === 'radyo') soundFx.playRadioZap();
    else soundFx.playCard();
  }, [phase, isMyTurn, stepIndex, genreRound, mode]);

  useEffect(() => {
    if (!isPlayingOrPaused) setRoleOpen(false);
  }, [isPlayingOrPaused]);

  if (phase === 'SETUP' || phase === 'SUMMARY') return null;

  const spotlight = isPlayingOrPaused ? ownerTheme.spotlight : myTheme.spotlight;
  const nextOwner =
    mode !== 'radyo' && !isLastStep
      ? getTurnOwner(mode, playerCount, steps, stepIndex + 1)
      : null;

  const otherRoles = assignedRoles
    .slice(0, playerCount)
    .map((role, idx) => ({ role, idx }))
    .filter((r) => r.idx !== seat);

  const readyDots = (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: playerCount }, (_, i) => {
        const t = seatTheme(i);
        const ok = readySeats.includes(i);
        const online = players[i]?.connected !== false;
        return (
          <span
            key={i}
            title={`${i + 1}. Oyuncu`}
            className="w-3.5 h-3.5 rounded-full transition-all"
            style={{
              backgroundColor: ok ? t.hex : 'transparent',
              border: `2px solid ${t.hex}`,
              opacity: online ? 1 : 0.3,
            }}
          />
        );
      })}
    </div>
  );

  const readyButton = (label: string) => (
    <div className="w-full flex flex-col items-center gap-3">
      {iAmReady ? (
        <div className="w-full max-w-sm min-h-[58px] rounded-2xl bg-white/[0.07] border border-white/[0.08] text-white/75 font-bold text-[16px] flex items-center justify-center gap-2">
          <Check className="w-5 h-5" />
          <span>
            Diğerleri bekleniyor · {readyCount}/{playerCount}
          </span>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            soundFx.playCard();
            onReady();
          }}
          className={`w-full max-w-sm min-h-[60px] rounded-2xl font-display text-[21px] font-extrabold inline-flex items-center justify-center gap-2 shadow-xl transition-transform active:scale-[0.98] ${myTheme.badgeBg} ${myTheme.badgeText}`}
        >
          <Check className="w-6 h-6" strokeWidth={3} />
          <span>{label}</span>
        </button>
      )}
      {readyDots}
      {host && (
        <button
          type="button"
          onClick={host.onForceStart}
          className="text-[13px] font-bold text-white/50 hover:text-white underline underline-offset-4"
        >
          Beklemeden başlat
        </button>
      )}
    </div>
  );

  const otherRoleChips = otherRoles.length > 0 && (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {otherRoles.map(({ role, idx }) => {
        const t = seatTheme(idx);
        return (
          <span
            key={idx}
            className={`text-[12.5px] font-bold px-2.5 py-1 rounded-lg bg-[#0e121a] border ${t.borderTint} text-white/85`}
          >
            <span
              className="inline-block w-2 h-2 rounded-full mr-1.5 align-middle"
              style={{ backgroundColor: t.hex }}
            />
            {role}
          </span>
        );
      })}
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto px-4 sm:px-8 py-4 sm:py-6 pt-safe pb-safe transition-[background] duration-300"
      style={{
        background: `radial-gradient(ellipse 90% 55% at 50% -4%, ${spotlight} 0%, #121722 66%, #0b0e14 100%)`,
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Sahne"
    >
      {/* Üst bar: sadece "Sen" rozeti + gerekli kontroller */}
      <header className="w-full max-w-xl mx-auto flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[13px] font-extrabold ${myTheme.badgeBg} ${myTheme.badgeText} max-w-[55%] truncate`}
        >
          SEN · {mode === 'radyo' ? `${seat + 1}. Oyuncu` : myRole}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          {isPlayingOrPaused && (
            <button
              type="button"
              onClick={() => setRoleOpen(true)}
              className="h-10 px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/85 text-[13px] font-bold inline-flex items-center gap-1.5"
            >
              <Eye className="w-4 h-4" />
              <span>Rolüm</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Sesleri kapat' : 'Sesleri aç'}
            className="w-10 h-10 rounded-xl bg-white/[0.07] hover:bg-white/[0.15] text-white/80 flex items-center justify-center"
          >
            {soundEnabled ? (
              <Volume2 className="w-[18px] h-[18px]" />
            ) : (
              <VolumeX className="w-[18px] h-[18px] text-white/40" />
            )}
          </button>
          {host ? (
            <button
              type="button"
              onClick={host.onFinish}
              aria-label="Sahneyi bitir"
              className="w-10 h-10 rounded-xl bg-white/[0.07] hover:bg-[#ff5475]/30 text-white/80 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            onLeave && (
              <button
                type="button"
                onClick={onLeave}
                aria-label="Odadan çık"
                className="w-10 h-10 rounded-xl bg-white/[0.07] hover:bg-[#ff5475]/30 text-white/80 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            )
          )}
        </div>
      </header>

      {/* "Rolüm" gizli penceresi */}
      {roleOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-start justify-center p-4 pt-16"
          onClick={() => setRoleOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Rolüm"
        >
          <div
            className={`w-full max-w-md bg-[#161c28] border-2 ${myTheme.borderTint} rounded-3xl p-6 shadow-2xl animate-modal-reveal text-center`}
            onClick={(e) => e.stopPropagation()}
          >
            {mode === 'radyo' ? (
              <>
                <div className="text-[13px] font-extrabold text-[#f5b727] mb-1">📻 {radioTopic}</div>
                {myStation && (
                  <>
                    <div className="font-display font-extrabold text-[24px] text-white mt-3">
                      {myStation.icon} {myStation.title}
                    </div>
                    <p className="text-[14px] text-white/70 mt-1.5">{myStation.hint}</p>
                  </>
                )}
              </>
            ) : (
              <>
                {scenario && (
                  <p className="text-[15px] font-semibold text-white/80 leading-snug">{scenario.text}</p>
                )}
                <div className="font-display font-extrabold text-[26px] text-white mt-4">{myRole}</div>
                {isGenreRound && activeGenre ? (
                  <p className="text-[15px] text-white/85 mt-1.5">
                    {activeGenre.icon} {activeGenre.roleCues[seat]}
                  </p>
                ) : (
                  mode === 'sahne' &&
                  myEmotion && <p className="text-[16px] text-white/85 mt-1.5">({myEmotion})</p>
                )}
                {mode === 'gizli' && myQuirk && (
                  <p className="text-[15px] font-semibold text-[#29c5f6] mt-3">🤫 {myQuirk}</p>
                )}
              </>
            )}
            <button
              type="button"
              onClick={() => setRoleOpen(false)}
              className={`mt-5 w-full min-h-[48px] rounded-xl font-extrabold text-[15px] ${myTheme.badgeBg} ${myTheme.badgeText}`}
            >
              Kapat
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 w-full max-w-xl mx-auto flex flex-col items-center justify-center gap-5 py-5 text-center">
        {/* ---------- BRIEFING · SAHNE MODLARI ---------- */}
        {phase === 'BRIEFING' && mode !== 'radyo' && scenario && (
          <div className="w-full flex flex-col items-center gap-5 animate-stage-pop">
            <div className="w-full bg-[#161c28]/95 border border-white/[0.1] rounded-3xl px-5 py-6 shadow-2xl">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-[#f5b727] mb-2">
                {scenario.title}
              </div>
              <p className="font-display font-bold text-[20px] sm:text-[24px] leading-snug text-white text-balance">
                {scenario.text}
              </p>

              <div className={`mt-5 bg-[#0e121a] border-2 ${myTheme.borderTint} rounded-2xl p-4 text-left`}>
                <span
                  className={`text-[11.5px] font-extrabold px-2.5 py-0.5 rounded-lg ${myTheme.badgeBg} ${myTheme.badgeText}`}
                >
                  ROLÜN
                </span>
                <div className="font-display font-extrabold text-[22px] text-white leading-tight mt-2">
                  {myRole}
                </div>
                {mode === 'sahne' && myEmotion && (
                  <div className="flex items-center justify-between gap-2 mt-1.5">
                    <span className="text-[15px] font-semibold text-white/85">({myEmotion})</span>
                    {!iAmReady && (
                      <button
                        type="button"
                        onClick={onRerollEmotion}
                        aria-label="Tavrı değiştir"
                        className="w-9 h-9 rounded-lg bg-white/[0.07] hover:bg-white/[0.16] text-white/65 flex items-center justify-center shrink-0"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
                {mode === 'gizli' && myQuirk && (
                  <div className="flex items-center justify-between gap-2 mt-2">
                    <span className="text-[14.5px] font-semibold text-[#29c5f6] leading-snug">
                      🤫 {myQuirk}
                    </span>
                    {!iAmReady && (
                      <button
                        type="button"
                        onClick={onRerollQuirk}
                        aria-label="Derdi değiştir"
                        className="w-9 h-9 rounded-lg bg-white/[0.07] hover:bg-white/[0.16] text-white/65 flex items-center justify-center shrink-0"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
                {mode === 'yonetmen' && (
                  <div className="text-[13px] text-white/55 mt-1.5">
                    İlk söz doğal, sonra yönetmen karışacak.
                  </div>
                )}
              </div>

              {otherRoleChips && <div className="mt-4">{otherRoleChips}</div>}
            </div>
            {readyButton('Anladım')}
          </div>
        )}

        {/* ---------- BRIEFING · RADYO ---------- */}
        {phase === 'BRIEFING' && mode === 'radyo' && (
          <div className="w-full flex flex-col items-center gap-5 animate-stage-pop">
            <div className="w-full bg-[#161c28]/95 border border-white/[0.1] rounded-3xl px-5 py-6 shadow-2xl">
              <div className="flex items-center justify-center gap-2">
                <p className="font-display font-bold text-[21px] sm:text-[25px] leading-snug text-white text-balance">
                  📻 {radioTopic}
                </p>
                {host && (
                  <button
                    type="button"
                    onClick={host.onRerollTopic}
                    aria-label="Konuyu değiştir"
                    className="w-9 h-9 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/70 flex items-center justify-center shrink-0"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                )}
              </div>

              {myStation && (
                <div className={`mt-5 bg-[#0e121a] border-2 ${myTheme.borderTint} rounded-2xl p-4 text-left`}>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11.5px] font-extrabold px-2.5 py-0.5 rounded-lg ${myTheme.badgeBg} ${myTheme.badgeText}`}
                    >
                      SENİN KANALIN
                    </span>
                    {!iAmReady && (
                      <button
                        type="button"
                        onClick={onRerollStation}
                        aria-label="Spikeri değiştir"
                        className="w-9 h-9 rounded-lg bg-white/[0.07] hover:bg-white/[0.16] text-white/65 flex items-center justify-center shrink-0"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div className="font-display font-extrabold text-[21px] text-white leading-snug mt-2">
                    {myStation.icon} {myStation.title}
                  </div>
                  <div className="text-[13.5px] text-white/70 leading-snug mt-1">{myStation.hint}</div>
                </div>
              )}

              <p className="mt-4 text-[14px] font-semibold text-white/75">
                {seat === 0 ? (
                  <>
                    Yayını sen açıyorsun · açılış kelimesi{' '}
                    <strong className="text-[#f5b727]">“{radioStartWord}”</strong>
                  </>
                ) : (
                  <>Telefonun titreyince yayın sende: öncekinin son kelimesinden devam et.</>
                )}
              </p>
            </div>
            {readyButton('Anladım')}
          </div>
        )}

        {/* ---------- 2. PERDE · JANRA ---------- */}
        {phase === 'GENRE_BRIEFING' && activeGenre && (
          <div className="w-full flex flex-col items-center gap-5 animate-stage-pop">
            <div className="w-full bg-[#161c28]/95 border border-white/[0.1] rounded-3xl px-5 py-7 shadow-2xl">
              <div className="text-[50px] leading-none" aria-hidden="true">
                {activeGenre.icon}
              </div>
              <h2 className="font-display font-extrabold text-[32px] sm:text-[40px] text-[#f5b727] tracking-tight leading-tight mt-2">
                {activeGenre.label}
              </h2>
              <p className="mt-1.5 text-[14.5px] text-white/65">{activeGenre.summary}</p>

              <div className={`mt-5 bg-[#0e121a] border-2 ${myTheme.borderTint} rounded-2xl p-4 text-left`}>
                <span
                  className={`text-[11.5px] font-extrabold px-2.5 py-0.5 rounded-lg ${myTheme.badgeBg} ${myTheme.badgeText}`}
                >
                  {myRole}
                </span>
                <div className="text-[17px] font-bold text-white leading-snug mt-2">
                  → {activeGenre.roleCues[seat]}
                </div>
              </div>
            </div>
            {host && (
              <button
                type="button"
                onClick={host.onShuffleGenre}
                className="min-h-[44px] px-5 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/85 text-[14px] font-bold inline-flex items-center gap-2"
              >
                <Shuffle className="w-4 h-4" />
                <span>Başka janra</span>
              </button>
            )}
            {readyButton('Hazırım')}
          </div>
        )}

        {/* ---------- OYUN · SIRA SENDE ---------- */}
        {isPlayingOrPaused && isMyTurn && currentStep && (
          <div className="w-full flex flex-col items-center gap-5">
            <div
              key={`mine-${genreRound}-${stepIndex}`}
              className={`w-full min-h-[230px] sm:min-h-[270px] rounded-[2rem] px-6 py-9 flex flex-col items-center justify-center gap-2.5 shadow-[0_26px_65px_rgba(0,0,0,0.5)] animate-stage-pop ${
                phase === 'PAUSED' ? 'bg-white/[0.08] text-white/45' : `${myTheme.cardBg} ${myTheme.cardText}`
              }`}
            >
              {phase === 'PAUSED' ? (
                <span className="font-display font-extrabold text-[34px]">Duraklatıldı</span>
              ) : mode === 'radyo' ? (
                <>
                  <span className="text-[12px] font-extrabold uppercase tracking-[0.18em] opacity-60">
                    Yayındasın
                  </span>
                  <span className="text-[46px] leading-none" aria-hidden="true">
                    {myStation?.icon}
                  </span>
                  <span className="font-display font-extrabold text-[28px] sm:text-[36px] leading-tight text-balance">
                    {myStation?.title}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[12px] font-extrabold uppercase tracking-[0.16em] opacity-55">
                    Cümlende Geçir
                  </span>
                  <span className="font-display font-extrabold text-[40px] sm:text-[56px] leading-tight tracking-tight text-balance">
                    {currentStep.word}
                  </span>
                </>
              )}
            </div>

            {phase === 'PLAYING' && (
              <div key={`cue-${genreRound}-${stepIndex}`} className="animate-stage-pop max-w-md">
                {mode === 'radyo' ? (
                  <div className="font-display font-bold text-[21px] sm:text-[26px] text-[#f5b727]">
                    {stepIndex === 0 ? `Açılış kelimesi: “${radioStartWord}”` : '⚡ Öncekinin son kelimesinden devam!'}
                  </div>
                ) : isGenreRound && activeGenre ? (
                  <span className="font-display font-bold text-[19px] sm:text-[24px] leading-snug text-white/95">
                    ({activeGenre.roleCues[seat]})
                  </span>
                ) : mode === 'sahne' && myEmotion ? (
                  <span className="font-display font-bold text-[22px] sm:text-[28px] leading-snug text-white/95">
                    ({myEmotion})
                  </span>
                ) : mode === 'gizli' ? (
                  <span className="font-display font-bold text-[19px] text-white/85">
                    (gizli derdini belli etmeden 🤫)
                  </span>
                ) : mode === 'yonetmen' && currentStep.directorCue ? (
                  <div className="bg-[#ff6b4a]/18 border border-[#ff6b4a]/50 rounded-2xl px-5 py-3">
                    <div className="text-[11.5px] font-extrabold uppercase tracking-widest text-[#ff896e] mb-0.5">
                      Yönetmen
                    </div>
                    <div className="font-display font-bold text-[19px] sm:text-[23px] leading-snug text-white">
                      {currentStep.directorCue}
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        )}

        {/* ---------- OYUN · SIRA BAŞKASINDA ---------- */}
        {isPlayingOrPaused && !isMyTurn && (
          <div className="w-full flex flex-col items-center gap-4">
            {phase === 'PAUSED' ? (
              <span className="font-display font-extrabold text-[30px] text-white/50">Duraklatıldı</span>
            ) : (
              <div key={`other-${genreRound}-${stepIndex}`} className="flex flex-col items-center gap-3 animate-stage-pop">
                <span className="text-[13px] font-extrabold uppercase tracking-[0.2em] text-white/45">
                  {mode === 'radyo' ? 'Yayında' : 'Sıra'}
                </span>
                <span
                  className={`font-display font-extrabold text-[30px] sm:text-[40px] leading-tight px-6 py-3 rounded-2xl ${ownerTheme.badgeBg} ${ownerTheme.badgeText} text-balance`}
                >
                  {mode === 'radyo' ? `${owner + 1}. Oyuncu` : assignedRoles[owner] ?? `${owner + 1}. Oyuncu`}
                </span>
                {mode === 'radyo' ? (
                  <span className="text-[14px] font-semibold text-white/50 mt-1">
                    Hazır ol, her an sana geçebilir.
                  </span>
                ) : (
                  nextOwner === seat && (
                    <span className="text-[14px] font-semibold text-white/55 mt-1">Sonraki söz sende.</span>
                  )
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Alt kontroller */}
      {isPlayingOrPaused && (isMyTurn || host) && (
        <footer className="w-full max-w-xl mx-auto flex items-center justify-center gap-3">
          {host && (
            <button
              type="button"
              onClick={host.onPauseToggle}
              aria-label={phase === 'PAUSED' ? 'Devam et' : 'Duraklat'}
              className="w-14 h-14 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] text-white flex items-center justify-center shrink-0"
            >
              {phase === 'PAUSED' ? (
                <Play className="w-5 h-5" fill="currentColor" />
              ) : (
                <Pause className="w-5 h-5" fill="currentColor" />
              )}
            </button>
          )}

          {isMyTurn && mode !== 'radyo' && phase === 'PLAYING' ? (
            <button
              type="button"
              onClick={() => onNext(stepIndex)}
              className={`flex-1 h-14 px-6 rounded-2xl font-display text-[19px] font-extrabold inline-flex items-center justify-center gap-1.5 shadow-lg active:scale-[0.98] ${myTheme.badgeBg} ${myTheme.badgeText}`}
            >
              <span>
                {isLastStep
                  ? mode === 'sahne' && genreRound === 0
                    ? '2. Perde: Janra!'
                    : 'Sahneyi Bitir'
                  : 'Söyledim · Sıradaki'}
              </span>
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            host && (
              <button
                type="button"
                onClick={host.onForceNext}
                className="flex-1 h-14 px-5 rounded-2xl bg-white/[0.08] hover:bg-white/[0.16] text-white/85 font-bold text-[15px] inline-flex items-center justify-center gap-2"
              >
                {mode === 'radyo' ? <Zap className="w-4 h-4" /> : <SkipForward className="w-4 h-4" />}
                <span>{mode === 'radyo' ? 'Şimdi zapla' : 'Sırayı geç'}</span>
              </button>
            )
          )}
        </footer>
      )}
    </div>
  );
}
