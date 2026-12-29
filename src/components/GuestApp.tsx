import { Loader2, LogOut } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { soundFx } from '../audio/audioEngine';
import { PLAYER_THEMES } from '../data/gameData';
import { getClientId, RoomGuest } from '../net/room';
import type { GuestStatus } from '../net/room';
import type { RoomAction, RoomSnapshot } from '../types/game';
import { PlayerStage } from './PlayerStage';

interface GuestAppProps {
  code: string;
  onLeave: () => void;
}

/** Odaya katılan misafir telefonun tüm uygulaması. */
export function GuestApp({ code, onLeave }: GuestAppProps) {
  const [status, setStatus] = useState<GuestStatus>('connecting');
  const [snapshot, setSnapshot] = useState<RoomSnapshot | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [clientId] = useState(() => getClientId());
  const guestRef = useRef<RoomGuest | null>(null);

  useEffect(() => {
    soundFx.setMuted(!soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    const guest = new RoomGuest(code, clientId, {
      onStatus: setStatus,
      onSnapshot: setSnapshot,
    });
    guestRef.current = guest;
    guest.start();

    const onVisible = () => {
      if (document.visibilityState === 'visible') guest.poke();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('online', onVisible);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('online', onVisible);
      guest.destroy();
      guestRef.current = null;
    };
  }, [code, clientId]);

  // Odadayken ekran kapanmasın
  useEffect(() => {
    if (status !== 'connected') return;
    let lock: { release: () => Promise<void> } | null = null;
    let cancelled = false;
    const request = () => {
      if (!('wakeLock' in navigator)) return;
      const nav = navigator as unknown as {
        wakeLock: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> };
      };
      nav.wakeLock
        .request('screen')
        .then((l) => {
          if (cancelled) void l.release().catch(() => {});
          else lock = l;
        })
        .catch(() => {});
    };
    request();
    const onVis = () => {
      if (document.visibilityState === 'visible') request();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVis);
      if (lock) void lock.release().catch(() => {});
    };
  }, [status]);

  const send = useCallback((action: RoomAction) => {
    guestRef.current?.send(action);
  }, []);

  const seat = snapshot ? snapshot.players.findIndex((p) => p.clientId === clientId) : -1;
  const theme = PLAYER_THEMES[(Math.max(0, Math.min(3, seat)) as 0 | 1 | 2 | 3)];
  const inGame =
    snapshot !== null &&
    seat >= 0 &&
    seat < snapshot.playerCount &&
    snapshot.phase !== 'SETUP' &&
    snapshot.phase !== 'SUMMARY';

  const leaveButton = (
    <button
      type="button"
      onClick={onLeave}
      className="min-h-[44px] px-5 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white/80 font-bold text-[14px] inline-flex items-center gap-2"
    >
      <LogOut className="w-4 h-4" />
      <span>Odadan çık</span>
    </button>
  );

  // --- Bağlantı ekranları ---
  if (status === 'not-found' || status === 'full' || status === 'kicked') {
    const text =
      status === 'not-found'
        ? `“${code}” odası bulunamadı. Kodu ve oda sahibinin ekranının açık olduğunu kontrol et.`
        : status === 'full'
          ? 'Oda dolu (en fazla 4 kişi).'
          : 'Oda sahibi seni odadan çıkardı.';
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-5 px-6 text-center">
        <p className="text-[17px] font-semibold text-white/85 max-w-sm">{text}</p>
        {leaveButton}
      </div>
    );
  }

  if (!snapshot || seat < 0) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-5 px-6 text-center">
        <Loader2 className="w-9 h-9 text-[#f5b727] animate-spin" />
        <p className="text-[16px] font-semibold text-white/75">
          {status === 'reconnecting' ? 'Bağlantı koptu, yeniden bağlanıyor…' : `“${code}” odasına bağlanıyor…`}
        </p>
        {leaveButton}
      </div>
    );
  }

  const reconnectBanner = status !== 'connected' && (
    <div className="fixed top-0 inset-x-0 z-[80] bg-[#ff5475] text-white text-center text-[13px] font-bold py-1.5 pt-safe">
      Bağlantı koptu, yeniden bağlanıyor…
    </div>
  );

  if (inGame) {
    return (
      <>
        {reconnectBanner}
        <PlayerStage
          snapshot={snapshot}
          seat={seat}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onReady={() => send({ type: 'ready' })}
          onNext={(at) => send({ type: 'next', at })}
          onRerollEmotion={() => send({ type: 'rerollEmotion' })}
          onRerollQuirk={() => send({ type: 'rerollQuirk' })}
          onRerollStation={() => send({ type: 'rerollStation' })}
          onLeave={onLeave}
        />
      </>
    );
  }

  // --- Lobi / sahne arası / izleyici ---
  const isSpectator = snapshot.phase !== 'SETUP' && snapshot.phase !== 'SUMMARY' && seat >= snapshot.playerCount;
  const isSummary = snapshot.phase === 'SUMMARY';
  const showQuirks = isSummary && snapshot.mode === 'gizli' && snapshot.playerQuirks.length > 0;

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center gap-6 px-6 py-8 text-center pt-safe pb-safe">
      {reconnectBanner}
      <div className="text-[12px] font-bold uppercase tracking-wider text-white/40">Oda {code}</div>

      <div
        className="w-28 h-28 rounded-full flex items-center justify-center font-display font-extrabold text-[44px] shadow-xl"
        style={{ backgroundColor: theme.hex, color: '#0b0e14' }}
      >
        {seat + 1}
      </div>
      <div>
        <div className="font-display font-extrabold text-[26px] text-white">{seat + 1}. Oyuncusun</div>
        <div className="text-[14px] font-semibold mt-1" style={{ color: theme.hex }}>
          Rengin: {theme.name}
        </div>
      </div>

      {showQuirks ? (
        <div className="w-full max-w-sm flex flex-col gap-2 text-left">
          <div className="text-center text-[15px] font-bold text-white/80 mb-1">Gizli dertler</div>
          {snapshot.playerQuirks.slice(0, snapshot.playerCount).map((q, idx) => {
            const t = PLAYER_THEMES[idx as 0 | 1 | 2 | 3];
            return (
              <div key={idx} className={`bg-[#161c28] border ${t.borderTint} rounded-xl px-3.5 py-2.5`}>
                <div className="text-[12.5px] font-extrabold" style={{ color: t.hex }}>
                  {snapshot.assignedRoles[idx] ?? `${idx + 1}. Oyuncu`}
                </div>
                <div className="text-[14px] text-white/85 mt-0.5">{q}</div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-[15px] font-semibold text-white/60 max-w-xs">
          {isSpectator
            ? 'Sahne sen gelmeden başladı. Bir sonraki sahnede oyundasın.'
            : isSummary
              ? 'Sahne bitti 👏 Yenisini oda sahibi başlatacak.'
              : 'Oyunu oda sahibi başlatacak. Sıra sana gelince telefonun titrer.'}
        </p>
      )}

      <div className="flex items-center gap-2">
        {snapshot.players.map((p, idx) => {
          const t = PLAYER_THEMES[idx as 0 | 1 | 2 | 3];
          return (
            <span
              key={p.clientId}
              className="w-3.5 h-3.5 rounded-full"
              style={{ backgroundColor: t.hex, opacity: p.connected ? 1 : 0.3 }}
            />
          );
        })}
      </div>

      {leaveButton}
    </div>
  );
}
