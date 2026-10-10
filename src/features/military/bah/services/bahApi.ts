// BAH lookup: GET /bah?rank=E-6&zipCode=28310&withDependents=true
// The backend stores rates as integer cents.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../../store/baseQuery';

export interface ApiBahRate {
  id: string;
  rank: string;
  zipCode: string;
  withDependents: boolean;
  monthlyRate: number;
}

export const bahApi = createApi({
  reducerPath: 'bahApi',
  baseQuery: apiBaseQuery,
  endpoints: (builder) => ({
    lookupBah: builder.query<ApiBahRate, { rank: string; zipCode: string; withDependents: boolean }>({
      query: (params) => ({ url: '/bah', method: 'GET', params }),
    }),
  }),
});

export const { useLazyLookupBahQuery } = bahApi;
