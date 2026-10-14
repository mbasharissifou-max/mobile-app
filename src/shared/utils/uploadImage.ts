// Multipart image upload for RTK Query `queryFn`s.
//
// React Native sends file parts reliably only through a plain fetch + FormData
// (not fetchBaseQuery), so uploads live here. On a 401 we make one cheap
// authenticated call through the base query (which refreshes the token) and retry.

import { File } from 'expo-file-system';
import { getStoredAccessToken } from '../../services/tokenStorage';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';

const IMAGE_MIME_EXT = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'heic', 'heif'];

type BaseQueryFn = (arg: { url: string; method: string }) => Promise<unknown>;

export async function uploadImageRequest<T>(
  path: string,
  uri: string,
  baseQuery: BaseQueryFn,
  fileName = 'photo',
): Promise<{ data: T } | { error: { message: string; code?: string; statusCode?: number } }> {
  const ext = (uri.split('?')[0].match(/\.([a-zA-Z0-9]{2,5})$/)?.[1] ?? 'jpg').toLowerCase();
  const name = `${fileName}-${Date.now()}.${IMAGE_MIME_EXT.includes(ext) ? ext : 'jpg'}`;

  const send = async () => {
    const form = new FormData();
    // Expo's fetch only accepts Blob-like parts, so wrap the local file.
    form.append('file', new File(uri), name);
    const token = await getStoredAccessToken();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 90_000);
    try {
      return await fetch(`${BASE_URL}${path}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: form,
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    let res = await send();
    if (res.status === 401) {
      await baseQuery({ url: '/users/me', method: 'GET' });
      res = await send();
    }
    const json = await res.json().catch(() => null);
    if (!res.ok || !json?.success) {
      return {
        error: {
          message: json?.message ?? `Upload failed (${res.status}).`,
          code: json?.code,
          statusCode: res.status,
        },
      };
    }
    return { data: json.data as T };
  } catch (e) {
    const detail = e instanceof Error ? e.message : String(e);
    return { error: { message: `Could not send the photo (${detail}).`, code: 'FETCH_ERROR' } };
  }
}
