// src/features/messaging/hooks/useMessagingSocket.ts
//
// One shared Socket.IO connection to the backend's `/messaging` namespace,
// used by all flows (military, landlord, partner). Created once per app
// session. Also exposes plain helpers (getMessagingSocket / emitAck) for the
// call manager and the realtime bootstrap.

import { useEffect, useCallback, useSyncExternalStore } from 'react';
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

let sharedSocket: Socket | null = null;
let connectingPromise: Promise<Socket> | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((l) => l());
}

export async function getMessagingSocket(): Promise<Socket> {
  // Reuse the socket even while it is reconnecting — creating another one
  // would leave duplicate connections / duplicate events.
  if (sharedSocket) return sharedSocket;
  if (connectingPromise) return connectingPromise;

  connectingPromise = (async () => {
    const socket = io(`${SOCKET_HOST}/messaging`, {
      // Function form: a fresh token is read on every (re)connect.
      auth: (cb) => {
        getStoredAccessToken().then((token) => cb({ token }));
      },
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: Infinity,
    });
    sharedSocket = socket;
    socket.on('connect', notifyListeners);
    socket.on('disconnect', notifyListeners);
    return socket;
  })();

  try {
    return await connectingPromise;
  } finally {
    connectingPromise = null;
  }
}

export function isMessagingSocketConnected(): boolean {
  return !!sharedSocket?.connected;
}

/** Subscribe without a React component. Returns an unsubscribe function. */
export function onMessagingEvent<K extends keyof MessagingEvents>(
  event: K,
  handler: (payload: MessagingEvents[K]) => void,
): () => void {
  let cancelled = false;
  let attached: Socket | null = null;
  void getMessagingSocket().then((s) => {
    if (cancelled) return;
    attached = s;
    s.on(event as string, handler as any);
  });
  return () => {
    cancelled = true;
    attached?.off(event as string, handler as any);
  };
}

/** Emit and wait for the server's acknowledgement (rejects on timeout). */
export async function emitAck<T = any>(
  event: string,
  payload: unknown,
  timeoutMs = 10_000,
): Promise<T> {
  const s = await getMessagingSocket();
  return new Promise<T>((resolve, reject) => {
    s.timeout(timeoutMs).emit(event, payload, (err: unknown, res: T) =>
      err ? reject(err) : resolve(res),
    );
  });
}

export function emitMessaging(event: string, payload?: unknown) {
  void getMessagingSocket().then((s) => s.emit(event, payload));
}

/** Tears down the shared socket — call this from AuthContext.logout(). */
export function disconnectMessagingSocket() {
  sharedSocket?.disconnect();
  sharedSocket = null;
  connectingPromise = null;
  notifyListeners();
}

export function useMessagingSocket() {
  const isConnected = useSyncExternalStore(
    (onChange) => {
      listeners.add(onChange);
      return () => listeners.delete(onChange);
    },
    () => sharedSocket?.connected ?? false,
  );

  useEffect(() => {
    void getMessagingSocket();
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
      const s = sharedSocket;
      if (!s || !s.connected) return false;
      s.emit('message:send', { conversationId, ...body });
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
