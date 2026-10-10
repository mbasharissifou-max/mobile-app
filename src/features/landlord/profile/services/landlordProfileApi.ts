// Landlord profile: GET /users/me (includes landlordProfile),
// PATCH /users/me/landlord-profile, PATCH /users/me/details (name / phone).

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiLandlordProfile {
  companyName?: string | null;
  licenseNumber?: string | null;
  website?: string | null;
  address?: string | null;
  yearsExperience?: string | null;
  about?: string | null;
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
    updateOwnName: builder.mutation<unknown, { name: string; phone?: string }>({
      query: (body) => ({ url: '/users/me/details', method: 'PATCH', body }),
      invalidatesTags: ['Me'],
    }),
  }),
});

export const { useGetMeQuery, useUpdateLandlordProfileMutation, useUpdateOwnNameMutation } = landlordProfileApi;
