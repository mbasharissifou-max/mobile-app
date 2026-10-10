// AI assistant: GET /ai-chat/history, POST /ai-chat/messages (returns the reply).

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiAiMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export const aiChatApi = createApi({
  reducerPath: 'aiChatApi',
  baseQuery: apiBaseQuery,
  endpoints: (builder) => ({
    getAiHistory: builder.query<ApiAiMessage[], void>({
      query: () => ({ url: '/ai-chat/history', method: 'GET' }),
    }),
    sendAiMessage: builder.mutation<ApiAiMessage, { content: string }>({
      query: (body) => ({ url: '/ai-chat/messages', method: 'POST', body }),
    }),
  }),
});

export const { useGetAiHistoryQuery, useSendAiMessageMutation } = aiChatApi;
