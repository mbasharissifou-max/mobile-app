// src/features/messaging/services/messagingApi.ts
//
// Single shared RTK Query slice for the messaging backend, used by all three
// flows (military, landlord, partner).

import { createApi } from '@reduxjs/toolkit/query/react';
import { File } from 'expo-file-system';
import { apiBaseQuery } from '../../../store/baseQuery';

export type MessageType = 'text' | 'file' | 'image' | 'audio' | 'call';
export type MessageStatus = 'sent' | 'delivered' | 'read';

export interface ApiUserSummary {
  id: string;
  name: string;
  role: string;
  avatar?: string | null;
  avatarUrl?: string | null;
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
  status?: MessageStatus;
  clientId?: string | null;
  attachmentUrl?: string | null;
  durationSec?: number | null;
  meta?: { status?: 'completed' | 'missed' | 'declined'; durationSec?: number } | null;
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
  /** Only filled in by GET /conversations/:id. */
  blockedByMe?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SendMessageBody {
  content: string;
  type?: MessageType;
  fileName?: string;
  fileSize?: string;
  clientId?: string;
}

export interface SendAttachmentArgs {
  conversationId: string;
  uri: string;
  name: string;
  kind: 'image' | 'audio' | 'file';
  clientId: string;
  durationSec?: number;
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

    getConversation: builder.query<ApiConversation, string>({
      query: (id) => ({ url: `/conversations/${id}`, method: 'GET' }),
      providesTags: (_r, _e, id) => [{ type: 'Conversation' as const, id }, 'Conversation'],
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
    }),

    // Photos, documents and voice notes (multipart).
    // SDK 57's fetch only accepts Blob-like parts, so the local uri is wrapped
    // in expo-file-system's File (same pattern as the other upload endpoints).
    sendAttachment: builder.mutation<ApiMessage, SendAttachmentArgs>({
      query: ({ conversationId, uri, name, kind, clientId, durationSec, fileSize }) => {
        const form = new FormData();
        form.append('file', new File(uri), name);
        form.append('kind', kind);
        form.append('clientId', clientId);
        if (durationSec !== undefined) form.append('durationSec', String(Math.round(durationSec)));
        if (fileSize) form.append('fileSize', fileSize);
        return { url: `/conversations/${conversationId}/attachments`, method: 'POST', body: form };
      },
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

    blockUser: builder.mutation<{ message: string }, string>({
      query: (userId) => ({ url: `/blocks/${userId}`, method: 'POST' }),
      invalidatesTags: ['Conversation'],
    }),

    unblockUser: builder.mutation<{ message: string }, string>({
      query: (userId) => ({ url: `/blocks/${userId}`, method: 'DELETE' }),
      invalidatesTags: ['Conversation'],
    }),

    reportUser: builder.mutation<unknown, { userId: string; description: string }>({
      query: ({ userId, description }) => ({
        url: '/reports',
        method: 'POST',
        body: { targetType: 'user', targetId: userId, description },
      }),
    }),

    registerPushToken: builder.mutation<unknown, { token: string }>({
      query: (body) => ({ url: '/push/token', method: 'POST', body }),
    }),
  }),
});

export const {
  useListConversationsQuery,
  useGetConversationQuery,
  useGetOrCreateConversationMutation,
  useListMessagesQuery,
  useSendMessageMutation,
  useSendAttachmentMutation,
  useMarkConversationReadMutation,
  useLazySearchUsersQuery,
  useRegisterPushTokenMutation,
  useBlockUserMutation,
  useUnblockUserMutation,
  useReportUserMutation,
} = messagingApi;
