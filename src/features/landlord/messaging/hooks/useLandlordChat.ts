import { useState } from 'react';
import { MOCK_CHAT_MESSAGES } from '../constants/messagingData';
import { ChatMessage } from '../types/messaging.types';

export function useLandlordChat(conversationId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_CHAT_MESSAGES[conversationId] || []);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg: ChatMessage = {
      id: `m${Date.now()}`,
      text: input.trim(),
      sender: 'me',
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `m${Date.now()}`,
          text: 'Thanks for the update! I appreciate it.',
          sender: 'them',
          time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  return {
    messages,
    input,
    setInput,
    isTyping,
    sendMessage,
    loading: false,
    error: null as string | null,
  };
}