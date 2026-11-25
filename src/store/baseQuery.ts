// src/store/baseQuery.ts
//
// Custom RTK Query baseQuery for the HouseOps backend.
//
// Backend response envelope (see ResponseEnvelopeInterceptor):
//   success  { success: true,  data: T | null, message: string | null, path, timestamp, statusCode }
//   error    { success: false, code: string, message: string, fieldErrors: {field,message}[] | null, path, timestamp }
//
// This baseQuery:
//   - attaches the access token (from SecureStore) to every request
//   - unwraps `data` so query/mutation results are the inner payload directly
//   - merges the envelope's top-level `message` back into that payload as
//     `message`, since the backend's ResponseEnvelopeInterceptor pulls
//     `message` out of `data` for any { message, ...rest } result (e.g.
//     register, resendRegistrationOtp, forgotPassword) — without this merge
//     that message is silently dropped and callers see `result.message ===
//     undefined`
//   - on a 401 (and the request wasn't itself an auth endpoint), calls
//     POST /auth/refresh once, retries the original request, and clears the
//     stored session + notifies the app if the refresh itself fails
//   - supports both JSON bodies and FormData (multipart) bodies
//   - times out any request after REQUEST_TIMEOUT_MS so a hung native
//     fetch (e.g. a malformed multipart body) can't leave a mutation's
//     isLoading stuck true forever with no error ever surfacing

import { fetchBaseQuery, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import {
  getStoredAccessToken,
  getStoredRefreshToken,
  setStoredTokens,
  clearStoredTokens,
} from '../services/tokenStorage';

// EXPO_PUBLIC_ vars are inlined at build time by Expo — set this in your
// .env / app config (e.g. EXPO_PUBLIC_API_URL=http://192.168.1.10:3000/api/v1
// for a physical device on the same network as your dev machine; NOT
// localhost, since the device isn't the host running the backend).
const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';

const REQUEST_TIMEOUT_MS = 20_000;

export interface ApiFieldError {
  field: string;
  message: string;
}

export interface NormalizedApiError {
  message: string;
  code?: string;
  statusCode?: number;
  fieldErrors?: ApiFieldError[];
}

interface BackendSuccessEnvelope<T> {
  success: true;
  data: T | null;
  message: string | null;
  path: string;
  timestamp: string;
  statusCode: number;
}

interface BackendErrorEnvelope {
  success: false;
  code: string;
  message: string;
  fieldErrors: ApiFieldError[] | null;
  path: string;
  timestamp: string;
}

// Merges envelope.message back into envelope.data so callers can rely on
// `result.message` being populated for any endpoint whose backend response
// went through the { message, ...rest } branch of ResponseEnvelopeInterceptor.
// - data is an object  -> spread + attach message
// - data is null/undef -> return { message } on its own (e.g. resendRegistrationOtp,
//   forgotPassword, which only ever return { message })
// - no envelope message -> return data untouched
function mergeEnvelopeMessage(envelope: BackendSuccessEnvelope<unknown>): unknown {
  if (!envelope.message) return envelope.data;

  if (envelope.data && typeof envelope.data === 'object') {
    return { ...(envelope.data as object), message: envelope.message };
  }

  return { message: envelope.message };
}

// Called when a refresh attempt fails (refresh token itself expired/
// invalid) — wired up by AuthContext at startup so the app can drop back
// to the login screen.
export type SessionEndReason = 'expired' | 'suspended';
let onSessionExpired: ((reason: SessionEndReason) => void) | null = null;
export function registerSessionExpiredHandler(handler: (reason: SessionEndReason) => void) {
  onSessionExpired = handler;
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  prepareHeaders: async (headers) => {
    const token = await getStoredAccessToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return headers;
  },
});

// De-dupe concurrent refreshes: if several queries 401 at once, only one
// /auth/refresh call fires and the rest await it.
let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  const refreshToken = await getStoredRefreshToken();
  if (!refreshToken) throw new Error('No refresh token available.');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }

  const json = (await response.json()) as
    | BackendSuccessEnvelope<{ accessToken: string; refreshToken: string }>
    | BackendErrorEnvelope;

  if (!response.ok || !json.success || !json.data) {
    throw new Error('success' in json && !json.success ? json.message : 'Refresh failed.');
  }

  await setStoredTokens(json.data.accessToken, json.data.refreshToken);
  return json.data.accessToken;
}

export const apiBaseQuery: BaseQueryFn<
  Parameters<typeof rawBaseQuery>[0],
  unknown,
  NormalizedApiError
> = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error) {
    const fetchError = result.error as FetchBaseQueryError;
    const status = fetchError.status;

    // A timed-out or network-level failure reports status 'FETCH_ERROR' or
    // 'TIMEOUT_ERROR' (no numeric HTTP status) — surface that plainly
    // instead of falling through with an undefined message.
    if (status === 'TIMEOUT_ERROR' || status === 'FETCH_ERROR') {
      return {
        error: {
          message:
            status === 'TIMEOUT_ERROR'
              ? 'The request took too long. Please check your connection and try again.'
              : 'Could not reach the server. Please check your connection and try again.',
          code: status,
        },
      };
    }

    const url = typeof args === 'string' ? args : args.url;
    const isAuthEndpoint =
      url.includes('/auth/login') || url.includes('/auth/refresh') || url.includes('/auth/register');

    if (status === 401 && !isAuthEndpoint) {
      // A suspended account gets its own message instead of "Session expired".
      const first = fetchError.data as BackendErrorEnvelope | undefined;
      if (first?.message && /suspended/i.test(first.message)) {
        refreshPromise = null;
        await clearStoredTokens();
        onSessionExpired?.('suspended');
        return {
          error: {
            message: 'Your account has been suspended. Please contact support for help.',
            code: 'ACCOUNT_SUSPENDED',
            statusCode: 401,
          },
        };
      }
      try {
        refreshPromise = refreshPromise ?? refreshAccessToken();
        await refreshPromise;
        refreshPromise = null;
        // Retry the original request now that the token's refreshed.
        const retryResult = await rawBaseQuery(args, api, extraOptions);
        if (retryResult.error) {
          const body = retryResult.error.data as BackendErrorEnvelope | undefined;
          return {
            error: {
              message: body?.message ?? 'Something went wrong.',
              code: body?.code,
              statusCode: retryResult.error.status as number | undefined,
              fieldErrors: body?.fieldErrors ?? undefined,
            },
          };
        }
        const envelope = retryResult.data as BackendSuccessEnvelope<unknown>;
        return { data: mergeEnvelopeMessage(envelope) };
      } catch (refreshError) {
        refreshPromise = null;
        await clearStoredTokens();
        const suspended =
          refreshError instanceof Error && /suspended/i.test(refreshError.message);
        onSessionExpired?.(suspended ? 'suspended' : 'expired');
        return {
          error: suspended
            ? {
                message: 'Your account has been suspended. Please contact support for help.',
                code: 'ACCOUNT_SUSPENDED',
                statusCode: 401,
              }
            : {
                message: 'Session expired. Please sign in again.',
                code: 'SESSION_EXPIRED',
                statusCode: 401,
              },
        };
      }
    }

    const body = fetchError.data as BackendErrorEnvelope | undefined;
    return {
      error: {
        message: body?.message ?? 'Something went wrong.',
        code: body?.code,
        statusCode: status as number | undefined,
        fieldErrors: body?.fieldErrors ?? undefined,
      },
    };
  }

  const envelope = result.data as BackendSuccessEnvelope<unknown>;
  return { data: mergeEnvelopeMessage(envelope) };
};