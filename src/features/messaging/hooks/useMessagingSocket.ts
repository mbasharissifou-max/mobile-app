// src/features/messaging/hooks/useMessagingSocket.ts
//
// ONE shared Socket.IO connection to the backend's `/messaging` namespace,
// used by all flows (military, landlord, partner).
//
// REALTIME_V2: the socket object is created once and never replaced, so every
// listener stays attached. Connection is driven by connectMessagingSocket()
// (login) / disconnectMessagingSocket() (logout / account switch) and it
// reconnects on its own — including after the SERVER drops it (for example a
// rejected / expired token), which Socket.IO does not retry by itself.

import { useEffect, useCallback, useSyncExternalStore } from 'react';
import { AppState } from 'react-native';
import { io, Socket } from 'socket.io-client';
import { getStoredAccessToken } from '../../../services/tokenStorage';
import type { ApiMessage, MessageStatus } from '../services/messagingApi';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';
const SOCKET_HOST = API_URL.replace(/\/api\/v1\/?$/, '');

export interface IncomingCallPayload {
  callId: string;
  conversationId: string;
  caller?: { id: string; name: string; avatar?: string | null; avatarUrl?: string | null };
}

export type MessagingEvents = {
  'message:new': ApiMessage;
  'message:status': {
    conversationId: string;
    status: Exclude<MessageStatus, 'sent'>;
    messageIds: string[];
    byUserId: string;
  };
  'conversation:read': { userId: string; conversationId: string };
  typing: { conversationId: string; userId: string; isTyping: boolean };
  presence: { userId: string; isOnline: boolean };
  'call:incoming': IncomingCallPayload;
  'call:accepted': { callId: string };
  'call:ended': { callId: string; reason: string; durationSec: number };
  'call:signal': { callId: string; data: any };
  error: { message: string };
};

const socket: Socket = io(`${SOCKET_HOST}/messaging`, {
  autoConnect: false,
  // Function form: a fresh token is read on every (re)connect.
  auth: (cb) => {
    getStoredAccessToken()
      .then((token) => cb({ token }))
      .catch(() => cb({ token: null }));
  },
  transports: ['websocket'],
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  reconnectionAttempts: Infinity,
  timeout: 10_000,
});

const listeners = new Set<() => void>();
const notifyListeners = () => listeners.forEach((l) => l());

let wanted = false; // true while a user is signed in
let retryTimer: ReturnType<typeof setTimeout> | null = null;
let retryDelay = 1500;
let authFailureHandler: (() => void) | null = null;

function clearRetry() {
  if (retryTimer) clearTimeout(retryTimer);
  retryTimer = null;
}

function scheduleRetry() {
  if (!wanted || retryTimer || socket.connected) return;
  retryTimer = setTimeout(() => {
    retryTimer = null;
    if (wanted && !socket.connected) socket.connect();
  }, retryDelay);
  retryDelay = Math.min(retryDelay * 2, 8000);
}

socket.on('connect', () => {
  retryDelay = 1500;
  clearRetry();
  notifyListeners();
});
socket.on('disconnect', (reason) => {
  notifyListeners();
  // "io server disconnect" = the server closed it (e.g. bad / expired token).
  // Socket.IO does NOT reconnect after that, so we do.
  if (reason === 'io server disconnect') scheduleRetry();
});
socket.on('connect_error', () => {
  notifyListeners();
  if (!socket.active) scheduleRetry();
});
socket.on('error', (e: any) => {
  if (e?.message === 'Authentication failed.') {
    // The access token was refused: ask the app to refresh it (any API call
    // does), then the retry timer reconnects with the new token.
    authFailureHandler?.();
    scheduleRetry();
  }
});

// Phones put sockets to sleep in the background — reconnect on return.
AppState.addEventListener('change', (s) => {
  if (s === 'active') ensureConnected();
});

function ensureConnected() {
  if (wanted && !socket.connected) socket.connect();
}

/** Call after login (and whenever the signed-in user changes). */
export function connectMessagingSocket() {
  wanted = true;
  retryDelay = 1500;
  if (socket.connected) {
    // A previous account may still own this connection — start clean.
    socket.disconnect();
  }
  socket.connect();
}

/** Tears the connection down — logout / account switch. Listeners are kept. */
export function disconnectMessagingSocket() {
  wanted = false;
  clearRetry();
  socket.disconnect();
  notifyListeners();
}

export function setAuthFailureHandler(fn: (() => void) | null) {
  authFailureHandler = fn;
}

export async function getMessagingSocket(): Promise<Socket> {
  return socket;
}

export function isMessagingSocketConnected(): boolean {
  return socket.connected;
}

/** Subscribe without a React component. Returns an unsubscribe function. */
export function onMessagingEvent<K extends keyof MessagingEvents>(
  event: K,
  handler: (payload: MessagingEvents[K]) => void,
): () => void {
  socket.on(event as string, handler as any);
  return () => {
    socket.off(event as string, handler as any);
  };
}

/** Run `cb` every time the socket (re)connects. */
export function onMessagingConnect(cb: () => void): () => void {
  socket.on('connect', cb);
  return () => {
    socket.off('connect', cb);
  };
}

function waitForConnection(ms: number): Promise<boolean> {
  if (socket.connected) return Promise.resolve(true);
  ensureConnected();
  return new Promise((resolve) => {
    const done = (ok: boolean) => {
      clearTimeout(t);
      socket.off('connect', onConnect);
      resolve(ok);
    };
    const onConnect = () => done(true);
    const t = setTimeout(() => done(false), ms);
    socket.on('connect', onConnect);
  });
}

/** Emit and wait for the server's acknowledgement (rejects on timeout). */
export async function emitAck<T = any>(
  event: string,
  payload: unknown,
  timeoutMs = 10_000,
): Promise<T> {
  if (!(await waitForConnection(5000))) throw new Error('not-connected');
  return new Promise<T>((resolve, reject) => {
    socket.timeout(timeoutMs).emit(event, payload, (err: unknown, res: T) =>
      err ? reject(err) : resolve(res),
    );
  });
}

export function emitMessaging(event: string, payload?: unknown) {
  // Typing pings are worthless once stale — never queue them.
  if (!socket.connected && event === 'typing') return;
  socket.emit(event, payload);
}

export function useMessagingSocket() {
  const isConnected = useSyncExternalStore(
    (onChange) => {
      listeners.add(onChange);
      return () => listeners.delete(onChange);
    },
    () => socket.connected,
  );

  useEffect(() => {
    ensureConnected();
  }, []);

  const joinConversation = useCallback((conversationId: string) => {
    emitMessaging('conversation:join', conversationId);
  }, []);

  /** @returns true if sent over the socket, false if the caller should use REST. */
  const emitSend = useCallback(
    (
      conversationId: string,
      body: { content: string; type?: string; fileName?: string; fileSize?: string; clientId?: string },
    ): boolean => {
      if (!socket.connected) return false;
      socket.emit('message:send', { conversationId, ...body });
      return true;
    },
    [],
  );

  const emitMarkRead = useCallback((conversationId: string) => {
    emitMessaging('conversation:read', conversationId);
  }, []);

  const subscribe = useCallback(
    <K extends keyof MessagingEvents>(
      event: K,
      handler: (payload: MessagingEvents[K]) => void,
    ) => onMessagingEvent(event, handler),
    [],
  );

  return { isConnected, joinConversation, emitSend, emitMarkRead, subscribe };
}
