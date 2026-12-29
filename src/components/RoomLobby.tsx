import { Copy, LogIn, Share2, X } from 'lucide-react';
import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import { PLAYER_THEMES } from '../data/gameData';
import { buildJoinUrl, HOST_CLIENT_ID, MAX_ROOM_PLAYERS, normalizeRoomCode } from '../net/room';
import type { HostStatus } from '../net/room';
import type { RoomPlayer } from '../types/game';

interface HostLobbyProps {
  code: string;
  status: HostStatus | 'off';
  players: RoomPlayer[];
  onRemovePlayer: (clientId: string) => void;
  onRetry: () => void;
}

/** Oda sahibinin ana menüde gördüğü oda kodu + QR + oyuncu listesi. */
export function HostLobby({ code, status, players, onRemovePlayer, onRetry }: HostLobbyProps) {
  const [qrUrl, setQrUrl] = useState('');
  const joinUrl = code ? buildJoinUrl(code) : '';

  useEffect(() => {
    if (status !== 'open' || !joinUrl) {
      setQrUrl('');
      return;
    }
    let cancelled = false;
    QRCode.toDataURL(joinUrl, {
      margin: 1,
      width: 320,
      color: { dark: '#0b0e14', light: '#ffffff' },
    })
      .then((url) => {
        if (!cancelled) setQrUrl(url);
      })
      .catch(() => setQrUrl(''));
    return () => {
      cancelled = true;
    };
  }, [status, joinUrl]);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Laf Sende', text: `Oda kodu: ${code}`, url: joinUrl });
        return;
      }
      await navigator.clipboard.writeText(joinUrl);
    } catch {
      /* yoksay */
    }
  };

  if (status === 'error') {
    return (
      <div className="bg-[#0e121a] border border-[#ff5475]/40 rounded-2xl p-4 text-center">
        <p className="text-[14px] font-semibold text-white/80">Oda açılamadı. İnternet bağlantını kontrol et.</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 min-h-[42px] px-5 rounded-xl bg-white/[0.1] hover:bg-white/[0.18] text-white font-bold text-[14px]"
        >
          Tekrar dene
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#0e121a] border border-white/[0.06] rounded-2xl p-4 flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <div className="w-[112px] h-[112px] sm:w-[128px] sm:h-[128px] rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden">
          {qrUrl ? (
            <img src={qrUrl} alt="Odaya katılma QR kodu" className="w-full h-full" />
          ) : (
            <span className="text-[12px] font-bold text-[#0b0e14]/50">Açılıyor…</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-wider text-white/45">Oda Kodu</div>
          <div className="font-display font-extrabold text-[38px] sm:text-[44px] tracking-[0.18em] text-[#f5b727] leading-none mt-1">
            {status === 'open' ? code : '····'}
          </div>
          <p className="text-[12.5px] text-white/55 mt-2 leading-snug">
            Diğerleri QR’ı okutsun ya da “Katıl”a basıp kodu girsin.
          </p>
          {status === 'open' && (
            <button
              type="button"
              onClick={() => void handleShare()}
              className="mt-2 h-9 px-3 rounded-lg bg-white/[0.08] hover:bg-white/[0.16] text-white/85 text-[12.5px] font-bold inline-flex items-center gap-1.5"
            >
              {typeof navigator !== 'undefined' && 'share' in navigator ? (
                <Share2 className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>Linki paylaş</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {Array.from({ length: MAX_ROOM_PLAYERS }, (_, idx) => {
          const theme = PLAYER_THEMES[idx as 0 | 1 | 2 | 3];
          const p = players[idx];
          const isHostSeat = p?.clientId === HOST_CLIENT_ID;
          return (
            <div
              key={idx}
              className={`min-h-[44px] rounded-xl px-3 flex items-center justify-between gap-2 border ${
                p ? `${theme.borderTint} bg-white/[0.03]` : 'border-dashed border-white/[0.1]'
              }`}
            >
              <span className="inline-flex items-center gap-2 text-[13px] font-bold text-white/85 min-w-0">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{
                    backgroundColor: p ? theme.hex : 'transparent',
                    border: `2px solid ${theme.hex}`,
                    opacity: p && !p.connected ? 0.35 : 1,
                  }}
                />
                <span className="truncate">
                  {p
                    ? isHostSeat
                      ? `${idx + 1}. Sen`
                      : `${idx + 1}. Oyuncu${p.connected ? '' : ' · koptu'}`
                    : 'Boş'}
                </span>
              </span>
              {p && !isHostSeat && (
                <button
                  type="button"
                  onClick={() => onRemovePlayer(p.clientId)}
                  aria-label={`${idx + 1}. oyuncuyu çıkar`}
                  className="w-7 h-7 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.1] flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface JoinDialogProps {
  open: boolean;
  onClose: () => void;
  onJoin: (code: string) => void;
}

/** Ana menüdeki "Katıl" penceresi: 4 harfli oda kodunu gir. */
export function JoinDialog({ open, onClose, onJoin }: JoinDialogProps) {
  const [value, setValue] = useState('');

  useEffect(() => {
    if (open) setValue('');
  }, [open]);

  if (!open) return null;
  const code = normalizeRoomCode(value);

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Odaya katıl"
    >
      <form
        className="w-full max-w-sm bg-[#161c28] border border-white/[0.12] rounded-3xl p-6 shadow-2xl animate-modal-reveal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          if (code.length === 4) onJoin(code);
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-extrabold text-[22px] text-white">Odaya Katıl</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-xl bg-white/[0.07] hover:bg-white/[0.15] text-white/70 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <input
          autoFocus
          value={code}
          onChange={(e) => setValue(e.target.value)}
          inputMode="text"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          placeholder="ABCD"
          aria-label="Oda kodu"
          className="w-full h-16 rounded-2xl bg-[#0e121a] border border-white/[0.1] focus:border-[#f5b727] outline-none text-center font-display font-extrabold text-[34px] tracking-[0.3em] text-[#f5b727] placeholder:text-white/15"
        />
        <button
          type="submit"
          disabled={code.length !== 4}
          className="mt-4 w-full min-h-[54px] rounded-2xl bg-[#f5b727] hover:bg-[#ffc642] disabled:opacity-35 text-[#1c1200] font-display text-[19px] font-extrabold inline-flex items-center justify-center gap-2"
        >
          <LogIn className="w-5 h-5" />
          <span>Katıl</span>
        </button>
      </form>
    </div>
  );
}
