// src/features/messaging/services/messagingApi.ts
//
// Single shared RTK Query slice for the real messaging backend
// (POST/GET /conversations, /conversations/:id/messages, /conversations/:id/read).
// All three flows (military, landlord, partner) use this — there is only
// ever one conversations/messages table server-side, so there is no
// reason to fork this per flow. Flow-specific UI shaping happens in each
// flow's own hook (see src/features/*/messaging/hooks/*), which maps the
// shared DTOs below into that flow's existing `Conversation`/`ChatMessage`
// view types so screens/components require zero changes.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../store/baseQuery';

export type MessageType = 'text' | 'file' | 'image';

export interface ApiUserSummary {
  id: string;
  name: string;
  role: string;
  avatar?: string | null;
}

export interface ApiMessage {
  id: string;
  conversationId: string;
  senderId: string;
  sender?: ApiUserSummary;
  type: MessageType;
  content: string;
  fileName?: string;
  fileSize?: string;
  isRead: boolean;
  sentAt: string;
  createdAt: string;
}
export interface ApiUserSearchResult {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string | null;
}

export interface ApiConversationParticipant {
  conversationId: string;
  userId: string;
  user?: ApiUserSummary;
  isOnline: boolean;
  unreadCount: number;
}

export interface ApiConversation {
  id: string;
  participants: ApiConversationParticipant[];
  lastMessage: ApiMessage | null;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface SendMessageBody {
  content: string;
  type?: MessageType;
  fileName?: string;
  fileSize?: string;
}

export const messagingApi = createApi({
  reducerPath: 'messagingApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['Conversation', 'Message'],
  endpoints: (builder) => ({
    listConversations: builder.query<ApiConversation[], void>({
      query: () => ({ url: '/conversations', method: 'GET' }),
      providesTags: ['Conversation'],
    }),

    getOrCreateConversation: builder.mutation<ApiConversation, { participantIds: string[] }>({
      query: (body) => ({ url: '/conversations', method: 'POST', body }),
      invalidatesTags: ['Conversation'],
    }),

    listMessages: builder.query<ApiMessage[], string>({
      query: (conversationId) => ({
        url: `/conversations/${conversationId}/messages`,
        method: 'GET',
      }),
      providesTags: (_result, _err, conversationId) => [
        { type: 'Message' as const, id: conversationId },
      ],
    }),

    sendMessage: builder.mutation<
      ApiMessage,
      { conversationId: string; body: SendMessageBody }
    >({
      query: ({ conversationId, body }) => ({
        url: `/conversations/${conversationId}/messages`,
        method: 'POST',
        body,
      }),
      // No invalidation here on purpose — the socket's `message:new` event
      // (or the optimistic cache update in useMessagingSocket) is what
      // actually appends the sent message everywhere it needs to show up.
      // Invalidating here too would cause a redundant refetch race.
    }),

    markConversationRead: builder.mutation<{ message: string }, string>({
      query: (conversationId) => ({
        url: `/conversations/${conversationId}/read`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Conversation'],
    }),
    searchUsers: builder.query<ApiUserSearchResult[], { query: string; role?: string }>({
  query: ({ query, role }) => ({
    url: '/users/search',
    method: 'GET',
    params: role ? { query, role } : { query },
  }),
}),
  }),
});

export const {
  useListConversationsQuery,
  useGetOrCreateConversationMutation,
  useListMessagesQuery,
  useSendMessageMutation,
  useMarkConversationReadMutation,
  useLazySearchUsersQuery
} = messagingApi;
