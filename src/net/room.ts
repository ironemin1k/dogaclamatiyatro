import Peer, { type DataConnection } from 'peerjs';
import type { RoomAction, RoomPlayer, RoomSnapshot } from '../types/game';

/**
 * Sunucusuz çok telefonlu oda katmanı (WebRTC / PeerJS).
 * - Oda sahibinin telefonu oyunun tek doğruluk kaynağıdır; her değişiklikte durumu herkese yollar.
 * - Misafirler sadece hamle (hazırım, sıradaki, tavır değiştir) gönderir.
 * - Kopan misafir aynı cihaz kimliğiyle yeniden bağlanınca aynı koltuğa oturur.
 */

const PEER_PREFIX = 'lafsende-v1-';
const CODE_ALPHABET = 'ABCDEFGHJKLMNPRSTUVYZ';
export const MAX_ROOM_PLAYERS = 4;
export const HOST_CLIENT_ID = 'host';

type GuestMessage = { t: 'hello'; clientId: string } | { t: 'action'; action: RoomAction };
type HostMessage = { t: 'state'; snapshot: RoomSnapshot } | { t: 'full' } | { t: 'kicked' };

export function makeRoomCode(): string {
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return code;
}

export function normalizeRoomCode(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/İ/g, 'I')
    .replace(/[^A-Z]/g, '')
    .slice(0, 4);
}

export function buildJoinUrl(code: string): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('oda', code);
  return url.toString();
}

export function getClientId(): string {
  const key = 'ls_client_id';
  try {
    const saved = window.localStorage.getItem(key);
    if (saved) return saved;
    const fresh =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(key, fresh);
    return fresh;
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function errorType(err: unknown): string {
  return (err as { type?: string } | null)?.type ?? 'unknown';
}

/* ------------------------------------------------------------------ */
/*  ODA SAHİBİ                                                         */
/* ------------------------------------------------------------------ */

export type HostStatus = 'opening' | 'open' | 'error';

interface HostCallbacks {
  onStatus: (status: HostStatus, code: string) => void;
  onPlayersChange: (players: RoomPlayer[]) => void;
  onAction: (clientId: string, action: RoomAction) => void;
}

export class RoomHost {
  public code = '';
  private peer: Peer | null = null;
  private conns = new Map<string, DataConnection>();
  private players: RoomPlayer[] = [{ clientId: HOST_CLIENT_ID, connected: true }];
  private lastSnapshot: RoomSnapshot | null = null;
  private destroyed = false;
  private everOpened = false;
  private idAttempts = 0;
  private cb: HostCallbacks;

  constructor(cb: HostCallbacks) {
    this.cb = cb;
  }

  public start(): void {
    this.open();
  }

  private open(): void {
    if (this.destroyed) return;
    this.code = makeRoomCode();
    this.cb.onStatus('opening', this.code);
    const peer = new Peer(PEER_PREFIX + this.code, { debug: 0 });
    this.peer = peer;

    peer.on('open', () => {
      this.everOpened = true;
      this.idAttempts = 0;
      this.cb.onStatus('open', this.code);
    });

    peer.on('connection', (conn) => this.handleConnection(conn));

    peer.on('disconnected', () => {
      // Sinyal sunucusu koptu: mevcut oyuncular bağlı kalır, yeni katılım için tekrar bağlan.
      window.setTimeout(() => {
        if (!this.destroyed && !peer.destroyed && peer.disconnected) {
          try {
            peer.reconnect();
          } catch {
            /* yoksay */
          }
        }
      }, 1500);
    });

    peer.on('error', (err) => {
      const type = errorType(err);
      if (type === 'unavailable-id' && !this.everOpened && this.idAttempts < 6) {
        this.idAttempts += 1;
        peer.destroy();
        this.open();
        return;
      }
      if (type === 'peer-unavailable') return;
      if (!this.everOpened) this.cb.onStatus('error', this.code);
    });
  }

  private handleConnection(conn: DataConnection): void {
    let clientId: string | null = null;

    conn.on('data', (raw) => {
      const msg = raw as GuestMessage;
      if (!msg || typeof msg !== 'object') return;

      if (msg.t === 'hello') {
        const id = String(msg.clientId || '');
        if (!id || id === HOST_CLIENT_ID) return;
        const existingIdx = this.players.findIndex((p) => p.clientId === id);
        if (existingIdx === -1 && this.players.length >= MAX_ROOM_PLAYERS) {
          this.safeSend(conn, { t: 'full' });
          window.setTimeout(() => conn.close(), 400);
          return;
        }
        clientId = id;
        const previous = this.conns.get(id);
        this.conns.set(id, conn);
        if (previous && previous !== conn) {
          try {
            previous.close();
          } catch {
            /* yoksay */
          }
        }
        this.players =
          existingIdx === -1
            ? [...this.players, { clientId: id, connected: true }]
            : this.players.map((p) => (p.clientId === id ? { ...p, connected: true } : p));
        this.cb.onPlayersChange(this.players);
        if (this.lastSnapshot) {
          this.safeSend(conn, {
            t: 'state',
            snapshot: { ...this.lastSnapshot, players: this.players },
          });
        }
        return;
      }

      if (msg.t === 'action' && clientId) {
        this.cb.onAction(clientId, msg.action);
      }
    });

    const onGone = () => {
      if (!clientId || this.conns.get(clientId) !== conn) return;
      this.conns.delete(clientId);
      const id = clientId;
      this.players = this.players.map((p) => (p.clientId === id ? { ...p, connected: false } : p));
      this.cb.onPlayersChange(this.players);
    };
    conn.on('close', onGone);
    conn.on('error', onGone);
  }

  private safeSend(conn: DataConnection, msg: HostMessage): void {
    try {
      if (conn.open) void conn.send(msg);
    } catch {
      /* yoksay */
    }
  }

  public broadcast(snapshot: RoomSnapshot): void {
    this.lastSnapshot = snapshot;
    for (const conn of this.conns.values()) {
      this.safeSend(conn, { t: 'state', snapshot });
    }
  }

  public removePlayer(clientId: string): void {
    if (clientId === HOST_CLIENT_ID) return;
    const conn = this.conns.get(clientId);
    this.conns.delete(clientId);
    if (conn) {
      this.safeSend(conn, { t: 'kicked' });
      window.setTimeout(() => conn.close(), 400);
    }
    this.players = this.players.filter((p) => p.clientId !== clientId);
    this.cb.onPlayersChange(this.players);
  }

  public destroy(): void {
    this.destroyed = true;
    for (const conn of this.conns.values()) {
      try {
        conn.close();
      } catch {
        /* yoksay */
      }
    }
    this.conns.clear();
    this.peer?.destroy();
    this.peer = null;
  }
}

/* ------------------------------------------------------------------ */
/*  MİSAFİR                                                            */
/* ------------------------------------------------------------------ */

export type GuestStatus =
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'not-found'
  | 'full'
  | 'kicked';

interface GuestCallbacks {
  onStatus: (status: GuestStatus) => void;
  onSnapshot: (snapshot: RoomSnapshot) => void;
}

export class RoomGuest {
  private peer: Peer | null = null;
  private conn: DataConnection | null = null;
  private destroyed = false;
  private finished = false;
  private everConnected = false;
  private notFoundCount = 0;
  private retryTimer: number | null = null;
  private connectTimer: number | null = null;
  private code: string;
  private clientId: string;
  private cb: GuestCallbacks;

  constructor(code: string, clientId: string, cb: GuestCallbacks) {
    this.code = code;
    this.clientId = clientId;
    this.cb = cb;
  }

  public start(): void {
    this.cb.onStatus('connecting');
    this.ensurePeer();
  }

  /** Telefon uykudan dönünce vb. bağlantıyı hemen kontrol et. */
  public poke(): void {
    if (this.destroyed || this.finished) return;
    if (!this.conn || !this.conn.open) this.ensurePeer();
  }

  public send(action: RoomAction): void {
    try {
      if (this.conn?.open) void this.conn.send({ t: 'action', action } satisfies GuestMessage);
    } catch {
      /* yoksay */
    }
  }

  private ensurePeer(): void {
    if (this.destroyed || this.finished) return;
    const existing = this.peer;
    if (existing && !existing.destroyed) {
      if (existing.disconnected) {
        try {
          existing.reconnect();
        } catch {
          this.scheduleRetry();
        }
      } else if (existing.open) {
        this.connect();
      }
      return;
    }

    const peer = new Peer({ debug: 0 });
    this.peer = peer;
    peer.on('open', () => this.connect());
    peer.on('disconnected', () => this.scheduleRetry());
    peer.on('error', (err) => {
      const type = errorType(err);
      if (type === 'peer-unavailable') {
        this.clearConnectTimer();
        this.conn = null;
        if (!this.everConnected) {
          this.notFoundCount += 1;
          if (this.notFoundCount >= 3) {
            this.finish('not-found');
            return;
          }
        }
      }
      this.scheduleRetry();
    });
  }

  private connect(): void {
    if (this.destroyed || this.finished || !this.peer?.open) return;
    if (this.conn?.open) return;

    const conn = this.peer.connect(PEER_PREFIX + this.code, { reliable: true });
    this.conn = conn;
    this.clearConnectTimer();
    this.connectTimer = window.setTimeout(() => {
      if (this.conn === conn && !conn.open) {
        try {
          conn.close();
        } catch {
          /* yoksay */
        }
        this.conn = null;
        this.scheduleRetry();
      }
    }, 9000);

    conn.on('open', () => {
      this.clearConnectTimer();
      this.everConnected = true;
      this.notFoundCount = 0;
      void conn.send({ t: 'hello', clientId: this.clientId } satisfies GuestMessage);
      this.cb.onStatus('connected');
    });

    conn.on('data', (raw) => {
      const msg = raw as HostMessage;
      if (!msg || typeof msg !== 'object') return;
      if (msg.t === 'state') this.cb.onSnapshot(msg.snapshot);
      else if (msg.t === 'full') this.finish('full');
      else if (msg.t === 'kicked') this.finish('kicked');
    });

    const onGone = () => {
      if (this.conn !== conn) return;
      this.conn = null;
      if (this.destroyed || this.finished) return;
      this.cb.onStatus(this.everConnected ? 'reconnecting' : 'connecting');
      this.scheduleRetry();
    };
    conn.on('close', onGone);
    conn.on('error', onGone);
  }

  private scheduleRetry(): void {
    if (this.destroyed || this.finished || this.retryTimer !== null) return;
    if (this.everConnected) this.cb.onStatus('reconnecting');
    this.retryTimer = window.setTimeout(() => {
      this.retryTimer = null;
      this.ensurePeer();
    }, 2000);
  }

  private clearConnectTimer(): void {
    if (this.connectTimer !== null) {
      window.clearTimeout(this.connectTimer);
      this.connectTimer = null;
    }
  }

  private finish(status: GuestStatus): void {
    this.finished = true;
    this.cb.onStatus(status);
    this.teardown();
  }

  private teardown(): void {
    if (this.retryTimer !== null) window.clearTimeout(this.retryTimer);
    this.retryTimer = null;
    this.clearConnectTimer();
    try {
      this.conn?.close();
    } catch {
      /* yoksay */
    }
    this.conn = null;
    this.peer?.destroy();
    this.peer = null;
  }

  public destroy(): void {
    this.destroyed = true;
    this.teardown();
  }
}
