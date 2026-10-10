import { useState, useCallback, useEffect, useRef } from 'react';
import type { ChatMessage } from '../types/ai.types';
import { useGetAiHistoryQuery, useSendAiMessageMutation } from '../services/aiChatApi';

const clock = (iso?: string) =>
  (iso ? new Date(iso) : new Date()).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

export function useAIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sendAiMessage] = useSendAiMessageMutation();
  const { data: history } = useGetAiHistoryQuery();
  const loadedHistory = useRef(false);

  // Show the conversation the user already had.
  useEffect(() => {
    if (!history || loadedHistory.current) return;
    loadedHistory.current = true;
    setMessages((current) =>
      current.length > 0
        ? current
        : history.map((m) => ({ id: m.id, role: m.role, content: m.content, timestamp: clock(m.createdAt) })),
    );
  }, [history]);

  const send = useCallback(
    async (text: string) => {
      const userMsg: ChatMessage = {
        id: `ai-msg-${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: clock(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInputText('');
      setIsTyping(true);
      try {
        const reply = await sendAiMessage({ content: text }).unwrap();
        setMessages((prev) => [
          ...prev,
          { id: reply.id, role: 'assistant', content: reply.content, timestamp: clock(reply.createdAt) },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-msg-${Date.now()}-err`,
            role: 'assistant',
            content: "Sorry, I couldn't reach the assistant right now. Please try again in a moment.",
            timestamp: clock(),
          },
        ]);
      } finally {
        setIsTyping(false);
      }
    },
    [sendAiMessage],
  );

  const handleSend = useCallback(() => {
    const text = inputText.trim();
    if (!text) return;
    void send(text);
  }, [inputText, send]);

  const handleSuggestedPrompt = useCallback((promptText: string) => void send(promptText), [send]);

  const isEmpty = messages.length === 0;

  return {
    messages,
    inputText,
    isTyping,
    isEmpty,
    setInputText,
    handleSend,
    handleSuggestedPrompt,
  };
}
