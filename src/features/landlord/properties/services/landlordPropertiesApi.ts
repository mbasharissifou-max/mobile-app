// Landlord property management.
// GET/POST /landlord/properties, GET/PATCH/DELETE /landlord/properties/:id,
// PATCH .../:id/listing-status, POST .../:id/images (multipart "file").

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';
import { File } from 'expo-file-system';
import { getStoredAccessToken } from '../../../../services/tokenStorage';

const UPLOAD_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';

export interface ApiLandlordProperty {
  id: string;
  title: string;
  description?: string | null;
  propertyType: string;
  listingStatus: string;
  approvalStatus: string;
  rejectionReason?: string | null;
  address: string;
  city: string;
  state: string;
  zip?: string | null;
  baseRent: number;
  deposit?: number | null;
  beds: number;
  baths: number | string;
  sqft?: number | null;
  leaseMonths?: number | null;
  availableFrom?: string | null;
  views?: number;
  inquiriesCount?: number;
  createdAt: string;
  landlord?: { idVerified?: boolean } | null;
  images?: { id: string; url: string; sortOrder: number }[];
  amenities?: { amenity: string }[];
  electricityProvider?: { id: string; displayName: string } | null;
  gasProvider?: { id: string; displayName: string } | null;
  waterProvider?: { id: string; displayName: string } | null;
  internetProvider?: { id: string; displayName: string } | null;
  trashProvider?: { id: string; displayName: string } | null;
  hoaProvider?: { id: string; displayName: string } | null;
}

interface ApiPage<T> {
  items: T[];
  total: number;
}

export interface SavePropertyPayload {
  title?: string;
  description?: string;
  propertyType?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  baseRent?: number;
  deposit?: number;
  beds?: number;
  baths?: number;
  sqft?: number;
  leaseMonths?: number;
  availableFrom?: string;
  amenities?: string[];
  militaryDiscountPct?: number;
  electricityProviderId?: string;
  gasProviderId?: string;
  waterProviderId?: string;
  internetProviderId?: string;
  trashProviderId?: string;
  hoaProviderId?: string;
  lat?: number;
  lng?: number;
}

export const landlordPropertiesApi = createApi({
  reducerPath: 'landlordPropertiesApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['MyProperties'],
  endpoints: (builder) => ({
    listMyProperties: builder.query<ApiPage<ApiLandlordProperty>, void>({
      query: () => ({ url: '/landlord/properties', method: 'GET', params: { pageSize: 100 } }),
      providesTags: ['MyProperties'],
    }),
    getMyProperty: builder.query<ApiLandlordProperty, string>({
      query: (id) => ({ url: `/landlord/properties/${id}`, method: 'GET' }),
      providesTags: ['MyProperties'],
    }),
    createMyProperty: builder.mutation<ApiLandlordProperty, SavePropertyPayload>({
      query: (body) => ({ url: '/landlord/properties', method: 'POST', body }),
      invalidatesTags: ['MyProperties'],
    }),
    updateMyProperty: builder.mutation<ApiLandlordProperty, { id: string; body: SavePropertyPayload }>({
      query: ({ id, body }) => ({ url: `/landlord/properties/${id}`, method: 'PATCH', body }),
      invalidatesTags: ['MyProperties'],
    }),
    deleteMyProperty: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/landlord/properties/${id}/remove`, method: 'POST' }),
      invalidatesTags: ['MyProperties'],
    }),
    setListingStatus: builder.mutation<
      unknown,
      { id: string; listingStatus: 'available' | 'occupied' }
    >({
      query: ({ id, listingStatus }) => ({
        url: `/landlord/properties/${id}/listing-status`,
        method: 'PATCH',
        body: { listingStatus },
      }),
      invalidatesTags: ['MyProperties'],
    }),
    submitMyProperty: builder.mutation<unknown, string>({
      query: (id) => ({ url: `/landlord/properties/${id}/submit`, method: 'POST' }),
      invalidatesTags: ['MyProperties'],
    }),
    uploadPropertyImage: builder.mutation<unknown, { id: string; uri: string }>({
      // Direct fetch instead of fetchBaseQuery: React Native sends multipart file parts
      // reliably only through a plain fetch + FormData.
      async queryFn({ id, uri }, _api, _extra, baseQuery) {
        const IMAGE_MIME: Record<string, string> = {
          jpg: 'image/jpeg',
          jpeg: 'image/jpeg',
          png: 'image/png',
          webp: 'image/webp',
          gif: 'image/gif',
          heic: 'image/heic',
          heif: 'image/heif',
        };
        const ext = (uri.split('?')[0].match(/\.([a-zA-Z0-9]{2,5})$/)?.[1] ?? 'jpg').toLowerCase();
        const knownExt = ext in IMAGE_MIME ? ext : 'jpg';
        const name = `photo-${Date.now()}.${knownExt}`;

        const send = async () => {
          const form = new FormData();
          // Expo SDK 57's fetch only accepts Blob-like parts - not { uri, name, type }.
          form.append('file', new File(uri), name);
          const token = await getStoredAccessToken();
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 90_000);
          try {
            return await fetch(`${UPLOAD_BASE_URL}/landlord/properties/${id}/images`, {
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
            // Any authenticated call refreshes the expired token; then retry once.
            await baseQuery({ url: `/landlord/properties/${id}`, method: 'GET' });
            res = await send();
          }
          const json = await res.json().catch(() => null);
          if (!res.ok || !json?.success) {
            return {
              error: {
                message: json?.message ?? `Photo upload failed (${res.status}).`,
                code: json?.code,
                statusCode: res.status,
              },
            };
          }
          return { data: json.data };
        } catch (e) {
          const detail = e instanceof Error ? e.message : String(e);
          console.warn('PHOTO UPLOAD ERROR', detail, uri);
          return {
            error: {
              message: `Could not send the photo (${detail}).`,
              code: 'FETCH_ERROR',
            },
          };
        }
      },
      invalidatesTags: ['MyProperties'],
    }),
    uploadPropertyDocument: builder.mutation<
      unknown,
      { id: string; uri: string; name: string; label: string }
    >({
      async queryFn({ id, uri, name, label }, _api, _extra, baseQuery) {
        const send = async () => {
          const form = new FormData();
          // Expo SDK 57's fetch only accepts Blob-like parts.
          form.append('file', new File(uri), name);
          form.append('label', label);
          const token = await getStoredAccessToken();
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 90_000);
          try {
            return await fetch(`${UPLOAD_BASE_URL}/landlord/properties/${id}/documents`, {
              method: 'POST',
              headers: { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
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
            await baseQuery({ url: `/landlord/properties/${id}`, method: 'GET' });
            res = await send();
          }
          const json = await res.json().catch(() => null);
          if (!res.ok || !json?.success) {
            return {
              error: {
                message: json?.message ?? `Document upload failed (${res.status}).`,
                code: json?.code,
                statusCode: res.status,
              },
            };
          }
          return { data: json.data };
        } catch (e) {
          const detail = e instanceof Error ? e.message : String(e);
          console.warn('DOCUMENT UPLOAD ERROR', detail, uri);
          return { error: { message: `Could not send the document (${detail}).`, code: 'FETCH_ERROR' } };
        }
      },
      invalidatesTags: ['MyProperties'],
    }),
  }),
});

export const {
  useListMyPropertiesQuery,
  useGetMyPropertyQuery,
  useCreateMyPropertyMutation,
  useUpdateMyPropertyMutation,
  useDeleteMyPropertyMutation,
  useUploadPropertyImageMutation,
  useUploadPropertyDocumentMutation,
  useSubmitMyPropertyMutation,
  useSetListingStatusMutation,
} = landlordPropertiesApi;
