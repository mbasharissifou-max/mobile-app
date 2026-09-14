// src/features/messaging/hooks/useMessagingSocket.ts
//
// One shared Socket.IO connection to the backend's `/messaging` namespace
// (see MessagingGateway), used by all three flows. A single socket is
// created per app session (not per screen) so switching between the
// conversations list and a chat screen doesn't reconnect/rejoin rooms —
// this hook just exposes that shared connection plus small helpers.
//
// Usage in a flow-specific hook:
//   const { emitSend, emitMarkRead, subscribe } = useMessagingSocket();
//   useEffect(() => subscribe('message:new', handler), [...]);

import { useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import { io, Socket } from 'socket.io-client';
import { getStoredAccessToken } from '../../../services/tokenStorage';
import type { ApiMessage } from '../services/messagingApi';

// EXPO_PUBLIC_API_URL is like http://192.168.1.10:3000/api/v1 — the
// socket namespace lives on the bare host (no /api/v1 prefix, no /messaging
// suffix in the URL itself; the namespace is passed separately below).
const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';
const SOCKET_HOST = API_URL.replace(/\/api\/v1\/?$/, '');

type MessagingEvents = {
  'message:new': ApiMessage;
  'conversation:read': { userId: string; conversationId: string };
  error: { message: string };
};

let sharedSocket: Socket | null = null;
let connectingPromise: Promise<Socket> | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((l) => l());
}

async function getOrCreateSocket(): Promise<Socket> {
  if (sharedSocket?.connected) return sharedSocket;
  if (connectingPromise) return connectingPromise;

  connectingPromise = (async () => {
    const token = await getStoredAccessToken();
    const socket = io(`${SOCKET_HOST}/messaging`, {
      auth: { token },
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

  const socket = await connectingPromise;
  connectingPromise = null;
  return socket;
}

/** Tears down the shared socket — call this from AuthContext.logout(). */
export function disconnectMessagingSocket() {
  sharedSocket?.disconnect();
  sharedSocket = null;
  connectingPromise = null;
}

export function useMessagingSocket() {
  const socketRef = useRef<Socket | null>(sharedSocket);

  const isConnected = useSyncExternalStore(
    (onChange) => {
      listeners.add(onChange);
      return () => listeners.delete(onChange);
    },
    () => sharedSocket?.connected ?? false,
  );

  useEffect(() => {
    let cancelled = false;
    getOrCreateSocket().then((socket) => {
      if (!cancelled) socketRef.current = socket;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const joinConversation = useCallback((conversationId: string) => {
    socketRef.current?.emit('conversation:join', conversationId);
  }, []);

  const emitSend = useCallback(
    (conversationId: string, body: { content: string; type?: string; fileName?: string; fileSize?: string }) => {
      socketRef.current?.emit('message:send', { conversationId, ...body });
    },
    [],
  );

  const emitMarkRead = useCallback((conversationId: string) => {
    socketRef.current?.emit('conversation:read', conversationId);
  }, []);

  const subscribe = useCallback(
    <K extends keyof MessagingEvents>(
      event: K,
      handler: (payload: MessagingEvents[K]) => void,
    ) => {
      const socket = socketRef.current;
      if (!socket) {
        // Socket not ready yet (still connecting) — attach once available.
        let attached: Socket | null = null;
        getOrCreateSocket().then((s) => {
          attached = s;
          s.on(event as string, handler as any);
        });
        return () => attached?.off(event as string, handler as any);
      }
      socket.on(event as string, handler as any);
      return () => socket.off(event as string, handler as any);
    },
    [],
  );

  return { isConnected, joinConversation, emitSend, emitMarkRead, subscribe };
}
