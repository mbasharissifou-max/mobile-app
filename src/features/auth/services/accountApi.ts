// src/features/auth/services/accountApi.ts
//
// Signed-in account actions (all roles):
//   POST /auth/me/change-password  - needs the current password, returns fresh tokens
//                                    (every other device is signed out)
//   POST /auth/me/delete-account   - needs the password; closes + anonymises the account
//
// Injected into authApi so it shares its cache and middleware.

import { authApi, type AuthTokens, type MessageResult } from './authApi';
import { setStoredTokens } from '../../../services/tokenStorage';

export interface ChangeOwnPasswordInput {
  currentPassword: string;
  newPassword: string;
}

export interface ChangeOwnPasswordResult extends AuthTokens {
  message: string;
}

export const accountApi = authApi.injectEndpoints({
  endpoints: (builder) => ({
    changeOwnPassword: builder.mutation<ChangeOwnPasswordResult, ChangeOwnPasswordInput>({
      query: (body) => ({ url: '/auth/me/change-password', method: 'POST', body }),
      onQueryStarted: async (_arg, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          // The old tokens stop working, so keep the new pair before anything else runs.
          await setStoredTokens(data.accessToken, data.refreshToken);
        } catch {
          // The caller sees the error from unwrap().
        }
      },
    }),

    deleteOwnAccount: builder.mutation<MessageResult, { password: string }>({
      query: (body) => ({ url: '/auth/me/delete-account', method: 'POST', body }),
    }),
  }),
});

export const { useChangeOwnPasswordMutation, useDeleteOwnAccountMutation } = accountApi;
