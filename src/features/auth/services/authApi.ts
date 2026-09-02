// src/features/auth/services/authApi.ts
//
// RTK Query slice for /auth endpoints. Replaces the old imperative
// authService — screens now use the generated hooks (useRegisterMutation,
// useLoginMutation, etc). See auth.controller.ts / auth.service.ts on the
// backend for the source of truth on each endpoint's contract.
//
// Endpoints that return tokens (verifyRegistrationOtp, login, refresh)
// persist them to SecureStore in their queryFn/onQueryStarted before
// resolving, so callers can rely on the tokens already being stored by
// the time the mutation promise settles.

import { createApi } from '@reduxjs/toolkit/query/react';
import { File } from 'expo-file-system';
import { apiBaseQuery } from '../../../store/baseQuery';
import { setStoredTokens } from '../../../services/tokenStorage';
import { User } from '../../../types';
import { UserRole } from '../../../constants/enums';

export interface RegisterResult {
  message: string;
  email: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
  /** From an image picker — { uri, name, type } — omit if no photo chosen. */
  image?: { uri: string; name: string; type: string };
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface VerifyRegistrationOtpResult extends AuthTokens {
  user: User;
  message: string;
}

export interface LoginResult extends AuthTokens {
  user: User;
  message: string;
  profileComplete: boolean;
}

export interface MessageResult {
  message: string;
}

// Since Expo SDK 56+, global.fetch is replaced by expo/fetch (a native
// OkHttp/URLSession implementation). It does not accept RN's classic
// { uri, name, type } FormData part shape — it requires a real File
// object from expo-file-system's new API instead.
async function buildRegisterForm(input: RegisterInput): Promise<FormData> {
  const form = new FormData();
  form.append('name', input.name);
  form.append('email', input.email);
  form.append('password', input.password);
  if (input.phone) form.append('phone', input.phone);
  if (input.image) {
    const file = new File(input.image.uri);
    form.append('image', file, input.image.name);
  }
  return form;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: apiBaseQuery,
  endpoints: (builder) => ({
    /**
     * POST /auth/register — multipart/form-data because `image` is an
     * optional file upload. No tokens are returned here; the account is
     * unverified until verifyRegistrationOtp succeeds.
     */
    register: builder.mutation<RegisterResult, RegisterInput>({
      queryFn: async (input, _api, _extraOptions, baseQuery) => {
        const body = await buildRegisterForm(input);
        const result = await baseQuery({
          url: '/auth/register',
          method: 'POST',
          body,
        });
        if (result.error) return { error: result.error };
        return { data: result.data as RegisterResult };
      },
    }),

    /**
     * POST /auth/verify-registration-otp — completes registration and
     * logs the user in. Persists tokens on success.
     */
    verifyRegistrationOtp: builder.mutation<
      VerifyRegistrationOtpResult,
      { email: string; otp: string }
    >({
      query: (body) => ({ url: '/auth/verify-registration-otp', method: 'POST', body }),
      onQueryStarted: async (_arg, { queryFulfilled }) => {
        const { data } = await queryFulfilled;
        await setStoredTokens(data.accessToken, data.refreshToken);
      },
    }),

    /** POST /auth/resend-registration-otp */
    resendRegistrationOtp: builder.mutation<MessageResult, { email: string }>({
      query: (body) => ({ url: '/auth/resend-registration-otp', method: 'POST', body }),
    }),

    /** POST /auth/login */
    login: builder.mutation<
      LoginResult,
      { email: string; password: string; rememberMe?: boolean }
    >({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      onQueryStarted: async (_arg, { queryFulfilled }) => {
        const { data } = await queryFulfilled;
        await setStoredTokens(data.accessToken, data.refreshToken);
      },
    }),

    /** POST /auth/logout — invalidates the refresh token server-side. */
    logout: builder.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
    }),

    /** POST /auth/forgot-password — always responds the same way, whether or not the email exists. */
    forgotPassword: builder.mutation<MessageResult, { email: string }>({
      query: (body) => ({ url: '/auth/forgot-password', method: 'POST', body }),
    }),

    /**
     * POST /auth/verify-forgot-password-otp — verifies the OTP and issues
     * a short-lived server-side "verified ticket" for this email. The
     * actual password change happens in changePassword, which consumes
     * that ticket.
     */
    verifyForgotPasswordOtp: builder.mutation<MessageResult, { email: string; otp: string }>({
      query: (body) => ({ url: '/auth/verify-forgot-password-otp', method: 'POST', body }),
    }),

    /**
     * POST /auth/change-password — requires a verified-but-unconsumed OTP
     * ticket from verifyForgotPasswordOtp for this email; fails if called
     * without going through that step first.
     */
    changePassword: builder.mutation<MessageResult, { email: string; newPassword: string }>({
      query: (body) => ({ url: '/auth/change-password', method: 'POST', body }),
    }),

    /** POST /users/me/select-role */
    selectRole: builder.mutation<User, { role: UserRole }>({
      query: (body) => ({ url: '/users/me/select-role', method: 'POST', body }),
    }),
  }),
});

export const {
  useRegisterMutation,
  useVerifyRegistrationOtpMutation,
  useResendRegistrationOtpMutation,
  useLoginMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useVerifyForgotPasswordOtpMutation,
  useChangePasswordMutation,
  useSelectRoleMutation,
} = authApi;