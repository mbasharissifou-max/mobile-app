import { useState, useCallback } from 'react';
import type { ChatMessage } from '../types/ai.types';
import { MOCK_AI_RESPONSES, DEFAULT_AI_RESPONSE } from '../constants/aiData';

export function useAIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const getAIResponse = useCallback((userMessage: string): string => {
    const lower = userMessage.toLowerCase();
    if (lower.includes('bah') || lower.includes('rate') || lower.includes('allowance')) {
      return MOCK_AI_RESPONSES.bah;
    }
    if (lower.includes('checklist') || lower.includes('pcs') || lower.includes('timeline')) {
      return MOCK_AI_RESPONSES.checklist;
    }
    if (lower.includes('neighborhood') || lower.includes('area') || lower.includes('near') || lower.includes('best')) {
      return MOCK_AI_RESPONSES.neighborhood;
    }
    if (lower.includes('job') || lower.includes('spouse') || lower.includes('employ')) {
      return MOCK_AI_RESPONSES.job;
    }
    return DEFAULT_AI_RESPONSE;
  }, []);

  const handleSend = useCallback(() => {
    const text = inputText.trim();
    if (!text) return;

    const now = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = {
      id: `ai-msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: now,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    const delay = 1200 + Math.random() * 800;
    setTimeout(() => {
      const response = getAIResponse(text);
      const aiMsg: ChatMessage = {
        id: `ai-msg-${Date.now()}-ai`,
        role: 'assistant',
        content: response,
        timestamp: new Date().toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, delay);
  }, [inputText, getAIResponse]);

  const handleSuggestedPrompt = useCallback(
    (promptText: string) => {
      const now = new Date().toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      });

      const userMsg: ChatMessage = {
        id: `ai-msg-${Date.now()}`,
        role: 'user',
        content: promptText,
        timestamp: now,
      };

      setMessages((prev) => [...prev, userMsg]);
      setInputText('');
      setIsTyping(true);

      const delay = 1200 + Math.random() * 800;
      setTimeout(() => {
        const response = getAIResponse(promptText);
        const aiMsg: ChatMessage = {
          id: `ai-msg-${Date.now()}-ai`,
          role: 'assistant',
          content: response,
          timestamp: new Date().toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit',
          }),
        };

        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      }, delay);
    },
    [getAIResponse]
  );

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