// src/features/landlord/messaging/hooks/useLandlordConversations.ts
import { useEffect, useMemo, useState, useCallback } from 'react';
import { useAuth } from '@/shared/context/AuthContext';
import {
  useListConversationsQuery,
  useMarkConversationReadMutation,
} from '@/features/messaging/services/messagingApi';
import { useMessagingSocket } from '@/features/messaging/hooks/useMessagingSocket';
import type { Conversation, MessageFilter } from '../types/messaging.types';
import type { ApiConversation } from '@/features/messaging/services/messagingApi';

// Landlord's category set is 'military' | 'support' (see MessageFilter in
// this flow's types) — map the other participant's role accordingly.
function categoryFromRole(role: string): MessageFilter {
  if (role === 'military_family') return 'military';
  if (role === 'support') return 'support';
  return 'all';
}

function toViewModel(apiConvo: ApiConversation, myUserId: string): Conversation {
  const other = apiConvo.participants.find((p) => p.userId !== myUserId);
  const category = categoryFromRole(other?.user?.role ?? 'support');

  return {
    id: apiConvo.id,
    participant: {
      name: other?.user?.name ?? 'Unknown',
      role: (other?.user?.role as any) ?? 'support',
      avatar: other?.user?.avatar ?? undefined,
      isOnline: other?.isOnline ?? false,
    },
    lastMessage: apiConvo.lastMessage?.content ?? '',
    lastMessageTime: apiConvo.lastMessage
      ? new Date(apiConvo.lastMessage.sentAt).toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
        })
      : '',
    unreadCount: apiConvo.unreadCount,
    category,
  };
}

export function useLandlordConversations() {
  const { user } = useAuth();
  const { data, isLoading, refetch } = useListConversationsQuery();
  const [markReadMutation] = useMarkConversationReadMutation();
  const { subscribe } = useMessagingSocket();
  const [activeFilter, setActiveFilter] = useState<MessageFilter>('all');

  useEffect(() => {
    const offNew = subscribe('message:new', () => refetch());
    const offRead = subscribe('conversation:read', () => refetch());
    return () => {
      offNew();
      offRead();
    };
  }, [subscribe, refetch]);

  const conversations = useMemo(
    () => (data ?? []).map((c) => toViewModel(c, user?.id ?? '')),
    [data, user?.id],
  );

  const filteredConversations = useMemo(() => {
    if (activeFilter === 'all') return conversations;
    if (activeFilter === 'unread') return conversations.filter((c) => c.unreadCount > 0);
    return conversations.filter((c) => c.category === activeFilter);
  }, [conversations, activeFilter]);

  const totalUnread = useMemo(
    () => conversations.reduce((sum, c) => sum + c.unreadCount, 0),
    [conversations],
  );

  const handleFilterChange = useCallback((filter: MessageFilter) => {
    setActiveFilter(filter);
  }, []);

  const markAsRead = useCallback(
    (conversationId: string) => {
      markReadMutation(conversationId);
    },
    [markReadMutation],
  );

  return {
    conversations: filteredConversations,
    activeFilter,
    totalUnread,
    handleFilterChange,
    markAsRead,
    loading: isLoading,
    refetch,
  };
}