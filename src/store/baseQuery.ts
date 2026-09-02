// src/store/baseQuery.ts
import { fetchBaseQuery, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import {
  getStoredAccessToken,
  getStoredRefreshToken,
  setStoredTokens,
  clearStoredTokens,
} from '../services/tokenStorage';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';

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

let onSessionExpired: (() => void) | null = null;
export function registerSessionExpiredHandler(handler: () => void) {
  onSessionExpired = handler;
}

const rawBaseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  // Was 10000 — too short for multipart image uploads (register w/ avatar).
  // A JSON login request finishes well under 10s, but a photo upload over a
  // slow/local dev network can exceed it, and fetchBaseQuery's internal
  // AbortController then reports a bare FETCH_ERROR with no HTTP round trip
  // ever completing — exactly the symptom we were chasing.
  timeout: 30000,
  prepareHeaders: async (headers) => {
    const token = await getStoredAccessToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return headers;
  },
});

let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  const refreshToken = await getStoredRefreshToken();
  if (!refreshToken) throw new Error('No refresh token available.');

  const response = await fetch(`${BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  const json = (await response.json()) as
    | BackendSuccessEnvelope<{ accessToken: string; refreshToken: string }>
    | BackendErrorEnvelope;

  if (!response.ok || !json.success || !json.data) {
    throw new Error('success' in json && !json.success ? json.message : 'Refresh failed.');
  }

  await setStoredTokens(json.data.accessToken, json.data.refreshToken);
  return json.data.accessToken;
}

export const apiBaseQuery: BaseQueryFn<Parameters<typeof rawBaseQuery>[0], unknown, NormalizedApiError> = async (
  args,
  api,
  extraOptions,
) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error) {
    const fetchError = result.error as FetchBaseQueryError;
    const status = fetchError.status;
    const url = typeof args === 'string' ? args : args.url;
    const isAuthEndpoint =
      url.includes('/auth/login') ||
      url.includes('/auth/refresh') ||
      url.includes('/auth/register') ||
      url.includes('/auth/logout');

    if (status === 401 && !isAuthEndpoint) {
      try {
        refreshPromise = refreshPromise ?? refreshAccessToken();
        await refreshPromise;
        refreshPromise = null;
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
        return { data: envelope.data };
      } catch {
        refreshPromise = null;
        await clearStoredTokens();
        onSessionExpired?.();
        return {
          error: {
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
  return { data: envelope.data };
};