// src/services/tokenStorage.ts
//
// Access/refresh tokens live in expo-secure-store (iOS Keychain / Android
// Keystore) instead of AsyncStorage — AsyncStorage is unencrypted on-disk
// key-value storage and isn't appropriate for auth tokens.
//
// Note: SecureStore keys must match /^[A-Za-z0-9._-]+$/ — no colons/slashes
// — which is why these differ slightly from STORAGE_KEYS' AsyncStorage-era
// naming (kept for the non-sensitive user-profile cache only).

import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'houseops_access_token';
const REFRESH_TOKEN_KEY = 'houseops_refresh_token';

export async function getStoredAccessToken(): Promise<string | null> {
  return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
}

export async function getStoredRefreshToken(): Promise<string | null> {
  return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
}

export async function setStoredTokens(accessToken: string, refreshToken: string): Promise<void> {
  await Promise.all([
    SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken),
    SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken),
  ]);
}

export async function clearStoredTokens(): Promise<void> {
  await Promise.all([
    SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
    SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
  ]);
}