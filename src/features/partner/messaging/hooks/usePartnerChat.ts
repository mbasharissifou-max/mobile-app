import { useState } from 'react';
import { MOCK_CHAT_MESSAGES } from '../constants/messagingData';
import { ChatMessage } from '../types/messaging.types';
export function usePartnerChat(conversationId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_CHAT_MESSAGES[conversationId] || []);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { id: 'm' + Date.now(), text: input.trim(), sender: 'me' as const, time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => { setMessages((prev) => [...prev, { id: 'm' + Date.now(), text: 'Got it, thank you!', sender: 'them' as const, time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) }]); setIsTyping(false); }, 1500);
  };
  return { messages, input, setInput, isTyping, sendMessage, loading: false, error: null as string | null };
}
