// Edit-profile details: GET/PATCH /users/me/details, the account itself
// (GET /users/me — name, phone, duty station, avatar, military profile),
// the profile photo (POST /users/me/avatar), plus the user's PCS moves
// (for the "completed moves" number on the profile screen).

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';
import { uploadImageRequest } from '../../../../shared/utils/uploadImage';
import type { User } from '../../../../types';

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
  tagTypes: ['ProfileDetails', 'Account'],
  endpoints: (builder) => ({
    /** The signed-in user, fresh from the server (includes `militaryProfile`). */
    getAccount: builder.query<User, void>({
      query: () => ({ url: '/users/me', method: 'GET' }),
      providesTags: ['Account'],
    }),
    getProfileDetails: builder.query<ApiProfileDetails, void>({
      query: () => ({ url: '/users/me/details', method: 'GET' }),
      providesTags: ['ProfileDetails'],
    }),
    updateProfileDetails: builder.mutation<ApiProfileDetails, UpdateProfileArgs>({
      query: (body) => ({ url: '/users/me/details', method: 'PATCH', body }),
      invalidatesTags: ['ProfileDetails', 'Account'],
    }),
    uploadAvatar: builder.mutation<{ avatarUrl: string }, { uri: string }>({
      async queryFn({ uri }, _api, _extra, baseQuery) {
        return uploadImageRequest<{ avatarUrl: string }>('/users/me/avatar', uri, baseQuery as never, 'avatar') as never;
      },
      invalidatesTags: ['Account'],
    }),
    getMyMoves: builder.query<{ id: string; moveDate: string }[], void>({
      query: () => ({ url: '/pcs/moves', method: 'GET' }),
    }),
  }),
});

export const {
  useGetAccountQuery,
  useGetProfileDetailsQuery,
  useUpdateProfileDetailsMutation,
  useUploadAvatarMutation,
  useGetMyMovesQuery,
} = profileApi;
