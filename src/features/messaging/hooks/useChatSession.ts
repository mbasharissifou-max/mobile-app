// src/features/messaging/hooks/useChatSession.ts
//
// Everything a chat screen needs, shared by the military, landlord and partner
// flows: Messenger-style optimistic sending (sending -> sent -> delivered ->
// seen), retry on failure, typing indicator, photos / documents / voice notes.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '@/shared/context/AuthContext';
import {
  useListMessagesQuery,
  useSendAttachmentMutation,
  useSendMessageMutation,
  type ApiMessage,
  type SendAttachmentArgs,
} from '../services/messagingApi';
import {
  emitAck,
  emitMessaging,
  isMessagingSocketConnected,
  onMessagingEvent,
  useMessagingSocket,
} from './useMessagingSocket';
import { useIsTyping } from '../store/typingStore';
import { humanFileSize, makeClientId } from '../utils/format';

export type ChatStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';

export interface ChatItem {
  /** stable list key (clientId while pending, server id otherwise) */
  key: string;
  id: string;
  clientId?: string;
  conversationId: string;
  senderId: string;
  mine: boolean;
  type: 'text' | 'image' | 'file' | 'audio' | 'call';
  content: string;
  fileName?: string;
  fileSize?: string;
  url?: string;
  localUri?: string;
  durationSec?: number;
  callStatus?: 'completed' | 'missed' | 'declined';
  sentAt: string;
  status: ChatStatus;
}

const RANK: Record<ChatStatus, number> = { sending: 0, failed: 0, sent: 1, delivered: 2, read: 3 };

function toItem(m: ApiMessage, me: string): ChatItem {
  const mine = m.senderId === me;
  const status: ChatStatus = m.status ?? (m.isRead ? 'read' : 'sent');
  return {
    key: m.clientId && mine ? m.clientId : m.id,
    id: m.id,
    clientId: m.clientId ?? undefined,
    conversationId: m.conversationId,
    senderId: m.senderId,
    mine,
    type: (['text', 'image', 'file', 'audio', 'call'] as const).includes(m.type as any)
      ? (m.type as ChatItem['type'])
      : 'text',
    content: m.content,
    fileName: m.fileName ?? undefined,
    fileSize: m.fileSize ?? undefined,
    url: m.attachmentUrl ?? undefined,
    durationSec: m.durationSec ?? m.meta?.durationSec ?? undefined,
    callStatus: m.meta?.status,
    sentAt: m.sentAt,
    status,
  };
}

export interface PickedAsset {
  uri: string;
  name: string;
  size?: number;
  durationSec?: number;
}

export function useChatSession(conversationId: string) {
  const { user } = useAuth();
  const me = user?.id ?? '';

  const { data, isLoading, refetch } = useListMessagesQuery(conversationId, {
    skip: !conversationId,
    refetchOnMountOrArgChange: true,
  });
  const [sendMessageMutation] = useSendMessageMutation();
  const [sendAttachmentMutation] = useSendAttachmentMutation();
  const { isConnected } = useMessagingSocket();
  const othersTyping = useIsTyping(conversationId);

  const [local, setLocal] = useState<ChatItem[]>([]);
  const [overrides, setOverrides] = useState<Record<string, ChatStatus>>({});
  const [input, setInput] = useState('');
  const attachmentArgs = useRef(new Map<string, SendAttachmentArgs>());

  // ── helpers ────────────────────────────────────────────────────────────
  const upsertLocal = useCallback((item: ChatItem) => {
    setLocal((prev) => {
      const idx = prev.findIndex(
        (p) => (item.clientId && p.clientId === item.clientId) || (item.id && p.id === item.id),
      );
      if (idx === -1) return [...prev, item];
      const next = prev.slice();
      next[idx] = { ...item, localUri: item.localUri ?? prev[idx].localUri };
      return next;
    });
  }, []);

  const applyServerMessage = useCallback(
    (m: ApiMessage) => {
      if (m.conversationId !== conversationId) return;
      upsertLocal(toItem(m, me));
    },
    [conversationId, me, upsertLocal],
  );

  const markFailed = useCallback((clientId: string) => {
    setLocal((prev) => prev.map((p) => (p.clientId === clientId ? { ...p, status: 'failed' } : p)));
  }, []);

  const markRead = useCallback(() => {
    if (conversationId) emitMessaging('conversation:read', conversationId);
  }, [conversationId]);

  // ── join room + mark read on open ────────────────────────────────────────
  useEffect(() => {
    if (!conversationId) return;
    emitMessaging('conversation:join', conversationId);
    markRead();
  }, [conversationId, markRead]);

  // ── live events ─────────────────────────────────────────────────────────
  useEffect(() => {
    const offNew = onMessagingEvent('message:new', (msg) => {
      if (msg.conversationId !== conversationId) return;
      applyServerMessage(msg);
      if (msg.senderId !== me) markRead();
    });
    const offStatus = onMessagingEvent('message:status', (ev) => {
      if (ev.conversationId !== conversationId) return;
      setOverrides((prev) => {
        const next = { ...prev };
        for (const id of ev.messageIds) {
          const cur = next[id];
          if (!cur || RANK[ev.status] > RANK[cur]) next[id] = ev.status;
        }
        return next;
      });
    });
    return () => {
      offNew();
      offStatus();
    };
  }, [conversationId, me, applyServerMessage, markRead]);

  // Re-sync after the connection comes back (events may have been missed).
  const wasConnected = useRef(isConnected);
  useEffect(() => {
    if (isConnected && !wasConnected.current && conversationId) {
      void refetch();
      markRead();
    }
    wasConnected.current = isConnected;
  }, [isConnected, conversationId, refetch, markRead]);

  // ── typing indicator (outgoing) ───────────────────────────────────────────
  const lastTypingEmit = useRef(0);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopTyping = useCallback(() => {
    if (typingTimer.current) clearTimeout(typingTimer.current);
    typingTimer.current = null;
    if (lastTypingEmit.current && conversationId) {
      emitMessaging('typing', { conversationId, isTyping: false });
    }
    lastTypingEmit.current = 0;
  }, [conversationId]);

  const onChangeText = useCallback(
    (text: string) => {
      setInput(text);
      if (!text.trim()) {
        stopTyping();
        return;
      }
      const now = Date.now();
      if (now - lastTypingEmit.current > 3000 && conversationId) {
        emitMessaging('typing', { conversationId, isTyping: true });
        lastTypingEmit.current = now;
      }
      if (typingTimer.current) clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(stopTyping, 2500);
    },
    [conversationId, stopTyping],
  );

  useEffect(() => stopTyping, [stopTyping]);

  // ── sending ──────────────────────────────────────────────────────────────
  const deliverText = useCallback(
    async (item: ChatItem) => {
      const body = { content: item.content, type: 'text' as const, clientId: item.clientId };
      try {
        let res: any = null;
        if (isMessagingSocketConnected()) {
          try {
            res = await emitAck('message:send', { conversationId, ...body }, 8000);
          } catch {
            res = null; // timeout -> fall back to REST (same clientId = no duplicate)
          }
        }
        if (!res || res.error) {
          res = await sendMessageMutation({ conversationId, body }).unwrap();
        }
        applyServerMessage(res as ApiMessage);
      } catch {
        if (item.clientId) markFailed(item.clientId);
      }
    },
    [conversationId, sendMessageMutation, applyServerMessage, markFailed],
  );

  const sendText = useCallback(
    async (raw?: string) => {
      const text = (raw ?? input).trim();
      if (!text || !conversationId) return;
      setInput('');
      stopTyping();
      const clientId = makeClientId();
      const pending: ChatItem = {
        key: clientId,
        id: '',
        clientId,
        conversationId,
        senderId: me,
        mine: true,
        type: 'text',
        content: text,
        sentAt: new Date().toISOString(),
        status: 'sending',
      };
      upsertLocal(pending);
      await deliverText(pending);
    },
    [input, conversationId, me, stopTyping, upsertLocal, deliverText],
  );

  const uploadAttachment = useCallback(
    async (args: SendAttachmentArgs) => {
      try {
        const res = await sendAttachmentMutation(args).unwrap();
        applyServerMessage(res);
        attachmentArgs.current.delete(args.clientId);
      } catch {
        markFailed(args.clientId);
      }
    },
    [sendAttachmentMutation, applyServerMessage, markFailed],
  );

  const sendAttachment = useCallback(
    async (asset: PickedAsset, kind: 'image' | 'audio' | 'file') => {
      if (!conversationId) return;
      const clientId = makeClientId();
      const fileSize = humanFileSize(asset.size);
      const args: SendAttachmentArgs = {
        conversationId,
        uri: asset.uri,
        name: asset.name,
        kind,
        clientId,
        durationSec: asset.durationSec,
        fileSize,
      };
      attachmentArgs.current.set(clientId, args);
      upsertLocal({
        key: clientId,
        id: '',
        clientId,
        conversationId,
        senderId: me,
        mine: true,
        type: kind,
        content: kind === 'image' ? '📷 Photo' : kind === 'audio' ? '🎤 Voice message' : `📎 ${asset.name}`,
        fileName: asset.name,
        fileSize,
        localUri: asset.uri,
        durationSec: asset.durationSec,
        sentAt: new Date().toISOString(),
        status: 'sending',
      });
      await uploadAttachment(args);
    },
    [conversationId, me, upsertLocal, uploadAttachment],
  );

  const retry = useCallback(
    async (item: ChatItem) => {
      if (!item.clientId) return;
      setLocal((prev) => prev.map((p) => (p.clientId === item.clientId ? { ...p, status: 'sending' } : p)));
      if (item.type === 'text') {
        await deliverText({ ...item, status: 'sending' });
      } else {
        const args = attachmentArgs.current.get(item.clientId);
        if (args) await uploadAttachment(args);
        else markFailed(item.clientId);
      }
    },
    [deliverText, uploadAttachment, markFailed],
  );

  // ── merged, ordered list ────────────────────────────────────────────────────
  const items = useMemo(() => {
    const server = (data ?? []).map((m) => toItem(m, me));
    const ids = new Set(server.map((i) => i.id));
    const cids = new Set(server.map((i) => i.clientId).filter(Boolean) as string[]);
    const localOnly = local.filter(
      (l) => !(l.id && ids.has(l.id)) && !(l.clientId && cids.has(l.clientId)),
    );
    const merged = [...server, ...localOnly].map((i) => {
      const o = i.id ? overrides[i.id] : undefined;
      return o && i.mine && RANK[o] > RANK[i.status] ? { ...i, status: o } : i;
    });
    return merged.sort((a, b) => new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime());
  }, [data, local, overrides, me]);

  return {
    items,
    loading: isLoading,
    input,
    onChangeText,
    sendText,
    sendAttachment,
    retry,
    othersTyping,
    me,
  };
}
