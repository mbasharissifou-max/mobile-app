import { useState, useCallback, useRef } from 'react';
import type { Message } from '../types/messaging.types';
import { MOCK_MESSAGES, AUTO_REPLIES } from '../constants/messagingData';

const CURRENT_USER_ID = 'user';

export function useChat(conversationId: string) {
  const [messages, setMessages] = useState<Message[]>(
    () => MOCK_MESSAGES[conversationId] || []
  );
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const replyIndexRef = useRef(0);

  const handleSend = useCallback(() => {
    const text = newMessage.trim();
    if (!text) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      conversationId,
      content: text,
      senderId: CURRENT_USER_ID,
      timestamp: new Date().toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      }),
      type: 'text',
      isRead: true,
    };

    setMessages((prev) => [...prev, userMsg]);
    setNewMessage('');

    // Fake typing indicator + reply
    setIsTyping(true);
    const replies = AUTO_REPLIES[conversationId] || AUTO_REPLIES.default;
    const delay = 1200 + Math.random() * 800;

    setTimeout(() => {
      const replyText = replies[replyIndexRef.current % replies.length];
      replyIndexRef.current += 1;

      const replyMsg: Message = {
        id: `msg-${Date.now()}-reply`,
        conversationId,
        content: replyText,
        senderId: conversationId,
        timestamp: new Date().toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
        }),
        type: 'text',
        isRead: false,
      };

      setMessages((prev) => [...prev, replyMsg]);
      setIsTyping(false);
    }, delay);
  }, [newMessage, conversationId]);

  const handleAttach = useCallback(() => {
    // Placeholder — just a toast from the caller
  }, []);

  return {
    messages,
    newMessage,
    isTyping,
    setNewMessage,
    handleSend,
    handleAttach,
  };
}