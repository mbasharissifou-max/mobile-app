// src/features/landlord/messaging/hooks/useLandlordChat.ts
import { useState, useCallback, useEffect, useMemo } from 'react';
import { useAuth } from '@/shared/context/AuthContext';
import {
  useListMessagesQuery,
  useSendMessageMutation,
} from '@/features/messaging/services/messagingApi';
import { useMessagingSocket } from '@/features/messaging/hooks/useMessagingSocket';
import type { ChatMessage } from '../types/messaging.types';
import type { ApiMessage } from '@/features/messaging/services/messagingApi';

function toViewModel(m: ApiMessage, myUserId: string): ChatMessage {
  return {
    id: m.id,
    text: m.content,
    sender: m.senderId === myUserId ? 'me' : 'them',
    time: new Date(m.sentAt).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }),
  };
}

export function useLandlordChat(conversationId: string) {
  const { user } = useAuth();
  const { data, isLoading } = useListMessagesQuery(conversationId, { skip: !conversationId });
  useSendMessageMutation(); // kept for parity/future use; sending goes over the socket below
  const { joinConversation, emitSend, emitMarkRead, subscribe } = useMessagingSocket();

  const [liveMessages, setLiveMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping] = useState(false);

  useEffect(() => {
    if (!conversationId) return;
    joinConversation(conversationId);
    emitMarkRead(conversationId);
  }, [conversationId, joinConversation, emitMarkRead]);

  useEffect(() => {
    return subscribe('message:new', (msg) => {
      if (msg.conversationId !== conversationId) return;
      setLiveMessages((prev) =>
        prev.some((m) => m.id === msg.id) ? prev : [...prev, toViewModel(msg, user?.id ?? '')],
      );
    });
  }, [subscribe, conversationId, user?.id]);

  const messages = useMemo(() => {
    const fetched = (data ?? []).map((m) => toViewModel(m, user?.id ?? ''));
    const fetchedIds = new Set(fetched.map((m) => m.id));
    return [...fetched, ...liveMessages.filter((m) => !fetchedIds.has(m.id))];
  }, [data, liveMessages, user?.id]);

  const sendMessage = useCallback(() => {
    const text = input.trim();
    if (!text || !conversationId) return;
    setInput('');
    emitSend(conversationId, { content: text, type: 'text' });
  }, [input, conversationId, emitSend]);

  return {
    messages,
    input,
    setInput,
    isTyping,
    sendMessage,
    loading: isLoading,
    error: null as string | null,
  };
}
