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
  const [sendMessageMutation] = useSendMessageMutation();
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
      emitMarkRead(conversationId);
    });
  }, [subscribe, conversationId, user?.id, emitMarkRead]);

  const messages = useMemo(() => {
    const fetched = (data ?? []).map((m) => toViewModel(m, user?.id ?? ''));
    const fetchedIds = new Set(fetched.map((m) => m.id));
    return [...fetched, ...liveMessages.filter((m) => !fetchedIds.has(m.id))];
  }, [data, liveMessages, user?.id]);

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || !conversationId) return;
    setInput('');
    if (emitSend(conversationId, { content: text, type: 'text' })) return;
    try {
      const sent = await sendMessageMutation({
        conversationId,
        body: { content: text, type: 'text' },
      }).unwrap();
      setLiveMessages((prev) =>
        prev.some((m) => m.id === sent.id) ? prev : [...prev, toViewModel(sent, user?.id ?? '')],
      );
    } catch {
      setInput(text);
    }
  }, [input, conversationId, emitSend, sendMessageMutation, user?.id]);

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
