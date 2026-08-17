import { useState, useMemo, useCallback } from 'react';
import type { Conversation, MessageFilter } from '../types/messaging.types';
import { MOCK_CONVERSATIONS } from '../constants/messagingData';

export function useLandlordConversations() {
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [activeFilter, setActiveFilter] = useState<MessageFilter>('all');

  const filteredConversations = useMemo(() => {
    if (activeFilter === 'all') return conversations;
    if (activeFilter === 'unread') return conversations.filter((c) => c.unreadCount > 0);
    return conversations.filter((c) => c.category === activeFilter);
  }, [conversations, activeFilter]);

  const totalUnread = useMemo(() => {
    return conversations.reduce((sum, c) => sum + c.unreadCount, 0);
  }, [conversations]);

  const handleFilterChange = useCallback((filter: MessageFilter) => {
    setActiveFilter(filter);
  }, []);

  const markAsRead = useCallback((conversationId: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === conversationId ? { ...c, unreadCount: 0 } : c))
    );
  }, []);

  return {
    conversations: filteredConversations,
    activeFilter,
    totalUnread,
    handleFilterChange,
    markAsRead,
    loading: false,
  };
}