// Landlord verification: GET /verification/me, POST /verification/documents
// (multipart: file, kind, label), POST /verification/submit.

import { createApi } from '@reduxjs/toolkit/query/react';
import { File } from 'expo-file-system';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiVerificationDoc {
  id: string;
  kind: 'business' | 'identity';
  label: string;
  fileUrl: string;
  createdAt?: string;
}

export interface ApiMyVerification {
  id: string;
  status: 'pending' | 'approved' | 'rejected';
  businessName?: string | null;
  submittedAt?: string | null;
  reviewedAt?: string | null;
  rejectionReason?: string | null;
  documents: ApiVerificationDoc[];
}

export const landlordVerificationApi = createApi({
  reducerPath: 'landlordVerificationApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['MyVerification'],
  endpoints: (builder) => ({
    getMyVerification: builder.query<ApiMyVerification, void>({
      query: () => ({ url: '/verification/me', method: 'GET' }),
      providesTags: ['MyVerification'],
    }),
    uploadVerificationDoc: builder.mutation<
      unknown,
      { uri: string; name: string; mimeType?: string; label: string }
    >({
      query: ({ uri, name, label }) => {
        const form = new FormData();
        // Expo SDK 57's fetch only accepts Blob-like parts - not { uri, name, type }.
        form.append('file', new File(uri), name);
        form.append('kind', 'business');
        form.append('label', label);
        return { url: '/verification/documents', method: 'POST', body: form };
      },
      invalidatesTags: ['MyVerification'],
    }),
    submitVerification: builder.mutation<unknown, { businessName?: string } | void>({
      query: (body) => ({ url: '/verification/submit', method: 'POST', body: body ?? {} }),
      invalidatesTags: ['MyVerification'],
    }),
  }),
});

export const {
  useGetMyVerificationQuery,
  useUploadVerificationDocMutation,
  useSubmitVerificationMutation,
} = landlordVerificationApi;
