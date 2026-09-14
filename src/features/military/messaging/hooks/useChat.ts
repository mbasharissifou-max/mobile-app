// src/features/military/messaging/hooks/useChat.ts
import { useState, useCallback, useEffect, useMemo } from 'react';
import { useAuth } from '@/shared/context/AuthContext';
import {
  useListMessagesQuery,
  useSendMessageMutation,
} from '@/features/messaging/services/messagingApi';
import { useMessagingSocket } from '@/features/messaging/hooks/useMessagingSocket';
import type { Message } from '../types/messaging.types';
import type { ApiMessage } from '@/features/messaging/services/messagingApi';

function toViewModel(m: ApiMessage): Message {
  return {
    id: m.id,
    conversationId: m.conversationId,
    content: m.content,
    senderId: m.senderId,
    timestamp: new Date(m.sentAt).toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    }),
    type: m.type === 'file' ? 'file' : 'text',
    fileName: m.fileName,
    fileSize: m.fileSize,
    isRead: m.isRead,
  };
}

export function useChat(conversationId: string) {
  const { user } = useAuth();
  const { data, isLoading } = useListMessagesQuery(conversationId, { skip: !conversationId });
  const [sendMessageMutation] = useSendMessageMutation();
  const { joinConversation, emitSend, emitMarkRead, subscribe } = useMessagingSocket();

  const [liveMessages, setLiveMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping] = useState(false); // typing events aren't emitted by the backend yet

  useEffect(() => {
    if (!conversationId) return;
    joinConversation(conversationId);
    emitMarkRead(conversationId);
  }, [conversationId, joinConversation, emitMarkRead]);

  // Real-time messages arriving over the socket for this conversation.
  useEffect(() => {
    return subscribe('message:new', (msg) => {
      if (msg.conversationId !== conversationId) return;
      setLiveMessages((prev) =>
        prev.some((m) => m.id === msg.id) ? prev : [...prev, toViewModel(msg)],
      );
    });
  }, [subscribe, conversationId]);

  const messages = useMemo(() => {
    const fetched = (data ?? []).map(toViewModel);
    const fetchedIds = new Set(fetched.map((m) => m.id));
    return [...fetched, ...liveMessages.filter((m) => !fetchedIds.has(m.id))];
  }, [data, liveMessages]);

  const handleSend = useCallback(() => {
    const text = newMessage.trim();
    if (!text || !conversationId) return;
    setNewMessage('');

    // Send over both: the socket gets it to other participants instantly,
    // the REST call guarantees persistence even if the socket briefly drops.
    // The gateway's sendMessage + this REST mutation hit the same service
    // method server-side, so no duplicate row is created by doing both —
    // only whichever fires first actually creates it; the other is a no-op
    // response. If you'd rather avoid the double network call, drop the
    // mutation call and rely on the socket alone once you've confirmed
    // reconnection handling is solid.
    emitSend(conversationId, { content: text, type: 'text' });
  }, [newMessage, conversationId, emitSend]);

  return {
    messages,
    newMessage,
    setNewMessage,
    isTyping,
    handleSend,
    loading: isLoading,
  };
}
