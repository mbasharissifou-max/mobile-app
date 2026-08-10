import { useState, useMemo } from 'react';
import { MOCK_CONVERSATIONS } from '../constants/messagingData';
import { Conversation, MessageFilter } from '../types/messaging.types';
export function usePartnerConversations() {
  const [conversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [activeFilter, setActiveFilter] = useState<MessageFilter>('all');
  const filteredConversations = useMemo(() => {
    switch (activeFilter) {
      case 'unread': return conversations.filter((c) => c.unreadCount > 0);
      case 'families': return conversations.filter((c) => c.type === 'family');
      case 'support': return conversations.filter((c) => c.type === 'support');
      case 'archived': return [];
      default: return conversations;
    }
  }, [conversations, activeFilter]);
  return { conversations: filteredConversations, activeFilter, setActiveFilter, loading: false, error: null as string | null, refetch: () => {} };
}
