// src/features/military/home/hooks/useRecentMessages.ts
//
// STEP 5: standalone hook for RecentMessages, same pattern as the other
// four. Reuses the existing shared `messagingApi.listConversations`
// (GET /conversations) — no new endpoint. That's the same request the
// full messaging screen already uses, so RTK Query dedupes it if both
// are mounted at once.

import { useMemo } from 'react';
import { useAuth } from '../../../../shared/context/AuthContext';
import { useListConversationsQuery } from '../../../messaging/services/messagingApi';
import { mapConversation } from '../utils/mappers';

const RECENT_MESSAGES_LIMIT = 2;

export function useRecentMessages() {
  const { user } = useAuth();
  const { data, isLoading, error, refetch } = useListConversationsQuery();

  const messages = useMemo(() => {
    // A conversation with no messages yet (e.g. created when a chat was opened
    // or an inquiry sent) has nothing to preview, so it isn't a "recent message".
    const conversations = (data ?? []).filter((c) => Boolean(c.lastMessage));
    return [...conversations]
      .sort((a, b) => {
        const aTime = new Date(a.lastMessage?.sentAt ?? a.updatedAt).getTime();
        const bTime = new Date(b.lastMessage?.sentAt ?? b.updatedAt).getTime();
        return bTime - aTime;
      })
      .slice(0, RECENT_MESSAGES_LIMIT)
      .map((conversation) => mapConversation(conversation, user?.id));
  }, [data, user?.id]);

  return {
    messages,
    loading: isLoading,
    error: error
      ? ((error as { message?: string }).message ?? 'Could not load your messages.')
      : null,
    refetch,
  };
}
