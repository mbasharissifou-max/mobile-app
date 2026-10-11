// src/features/military/messaging/hooks/useChat.ts
import { useState, useCallback, useEffect, useMemo } from 'react';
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

  // Real-time messages for this conversation (also mark them read while the chat is open).
  useEffect(() => {
    return subscribe('message:new', (msg) => {
      if (msg.conversationId !== conversationId) return;
      setLiveMessages((prev) =>
        prev.some((m) => m.id === msg.id) ? prev : [...prev, toViewModel(msg)],
      );
      emitMarkRead(conversationId);
    });
  }, [subscribe, conversationId, emitMarkRead]);

  const messages = useMemo(() => {
    const fetched = (data ?? []).map(toViewModel);
    const fetchedIds = new Set(fetched.map((m) => m.id));
    return [...fetched, ...liveMessages.filter((m) => !fetchedIds.has(m.id))];
  }, [data, liveMessages]);

  const handleSend = useCallback(async () => {
    const text = newMessage.trim();
    if (!text || !conversationId) return;
    setNewMessage('');

    // Socket first (instant for the other person). If the socket is not
    // connected yet (e.g. first message right after tapping "Message" on a
    // property) fall back to REST so the message is never lost.
    if (emitSend(conversationId, { content: text, type: 'text' })) return;
    try {
      const sent = await sendMessageMutation({
        conversationId,
        body: { content: text, type: 'text' },
      }).unwrap();
      setLiveMessages((prev) =>
        prev.some((m) => m.id === sent.id) ? prev : [...prev, toViewModel(sent)],
      );
    } catch {
      setNewMessage(text); // give the text back so the user can retry
    }
  }, [newMessage, conversationId, emitSend, sendMessageMutation]);

  return {
    messages,
    newMessage,
    setNewMessage,
    isTyping,
    handleSend,
    loading: isLoading,
  };
}
