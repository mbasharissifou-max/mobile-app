// Landlord profile: GET /users/me (includes landlordProfile),
// PATCH /users/me/landlord-profile, PATCH /users/me/details (name / phone).

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';
import { uploadImageRequest } from '../../../../shared/utils/uploadImage';

export interface ApiLandlordProfile {
  companyName?: string | null;
  licenseNumber?: string | null;
  website?: string | null;
  address?: string | null;
  yearsExperience?: string | null;
  about?: string | null;
  coverImageUrl?: string | null;
  rating?: number | string | null;
  reviewCount?: number | null;
}

export interface ApiMe {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  idVerified: boolean;
  landlordProfile?: ApiLandlordProfile | null;
  partnerProfile?: { rank?: string | null; title?: string | null; installationId?: string | null } | null;
}

export const landlordProfileApi = createApi({
  reducerPath: 'landlordProfileApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['Me'],
  endpoints: (builder) => ({
    getMe: builder.query<ApiMe, void>({
      query: () => ({ url: '/users/me', method: 'GET' }),
      providesTags: ['Me'],
    }),
    updateLandlordProfile: builder.mutation<unknown, Partial<Omit<ApiLandlordProfile, 'rating' | 'reviewCount'>>>({
      query: (body) => ({ url: '/users/me/landlord-profile', method: 'PATCH', body }),
      invalidatesTags: ['Me'],
    }),
    uploadAvatar: builder.mutation<{ avatarUrl: string }, { uri: string }>({
      async queryFn({ uri }, _api, _extra, baseQuery) {
        return uploadImageRequest<{ avatarUrl: string }>('/users/me/avatar', uri, baseQuery as never, 'avatar') as never;
      },
      invalidatesTags: ['Me'],
    }),
    uploadCover: builder.mutation<{ coverImageUrl: string }, { uri: string }>({
      async queryFn({ uri }, _api, _extra, baseQuery) {
        return uploadImageRequest<{ coverImageUrl: string }>('/users/me/landlord-profile/cover', uri, baseQuery as never, 'cover') as never;
      },
      invalidatesTags: ['Me'],
    }),
    updateOwnName: builder.mutation<unknown, { name: string; phone?: string }>({
      query: (body) => ({ url: '/users/me/details', method: 'PATCH', body }),
      invalidatesTags: ['Me'],
    }),
  }),
});

export const {
  useGetMeQuery,
  useUpdateLandlordProfileMutation,
  useUpdateOwnNameMutation,
  useUploadAvatarMutation,
  useUploadCoverMutation,
} = landlordProfileApi;