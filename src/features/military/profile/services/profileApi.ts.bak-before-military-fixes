// Edit-profile details: GET/PATCH /users/me/details, plus the user's PCS moves
// (for the "completed moves" number on the profile screen).

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiProfileDetails {
  name?: string;
  phone?: string | null;
  dutyStation?: string | null;
  branch: string | null;
  rank: string | null;
  bio: string | null;
  emergencyName: string | null;
  emergencyPhone: string | null;
  emergencyRelation: string | null;
}

export type UpdateProfileArgs = Partial<{
  name: string;
  phone: string;
  dutyStation: string;
  branch: string;
  rank: string;
  bio: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
}>;

export const profileApi = createApi({
  reducerPath: 'profileApi',
  baseQuery: apiBaseQuery,
  tagTypes: ['ProfileDetails'],
  endpoints: (builder) => ({
    getProfileDetails: builder.query<ApiProfileDetails, void>({
      query: () => ({ url: '/users/me/details', method: 'GET' }),
      providesTags: ['ProfileDetails'],
    }),
    updateProfileDetails: builder.mutation<ApiProfileDetails, UpdateProfileArgs>({
      query: (body) => ({ url: '/users/me/details', method: 'PATCH', body }),
      invalidatesTags: ['ProfileDetails'],
    }),
    getMyMoves: builder.query<{ id: string; moveDate: string }[], void>({
      query: () => ({ url: '/pcs/moves', method: 'GET' }),
    }),
  }),
});

export const {
  useGetProfileDetailsQuery,
  useUpdateProfileDetailsMutation,
  useGetMyMovesQuery,
} = profileApi;
