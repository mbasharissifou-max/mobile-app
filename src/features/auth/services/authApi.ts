// src/features/auth/services/authApi.ts
//
// RTK Query slice for /auth and /users/me endpoints. Replaces the old
// imperative authService — screens now use the generated hooks
// (useRegisterMutation, useLoginMutation, etc). See auth.controller.ts /
// auth.service.ts / users.controller.ts / partner-self-setup.controller.ts
// on the backend for the source of truth on each endpoint's contract.
//
// Endpoints that return tokens (verifyRegistrationOtp, login, refresh)
// persist them to SecureStore in their queryFn/onQueryStarted before
// resolving, so callers can rely on the tokens already being stored by
// the time the mutation promise settles.

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiBaseQuery } from '../../../store/baseQuery';
import { setStoredTokens } from '../../../services/tokenStorage';
import { User } from '../../../types';
import { UserRole } from '../../../constants/enums';
import { File } from 'expo-file-system';

export interface RegisterResult {
  message: string;
  email: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
  image?: { uri: string; name: string; type: string };
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface VerifyRegistrationOtpResult extends AuthTokens {
  user: User;
  message: string;
}

export interface LoginResult extends AuthTokens {
  user: User;
  message: string;
  profileComplete: boolean;
}

export interface MessageResult {
  message: string;
}

export interface CompleteMilitaryProfileInput {
  currentLatitude: number;
  currentLongitude: number;
  destinationLatitude: number;
  destinationLongitude: number;
  movingDate: string;
  // --- ADDED --- city names, already resolved by useLocationInfo's
  // autocomplete/reverse-geocode picker. Required: the backend uses these
  // to create the user's PCS Move (fromLocation/toLocation), which is what
  // the Home tab's MovePlanCard/MovingChecklist/UpcomingReminders read.
  currentCity: string;
  destinationCity: string;
}

export interface MilitaryProfileResult {
  userId: string;
  currentLatitude: number;
  currentLongitude: number;
  destinationLatitude: number;
  destinationLongitude: number;
  movingDate: string;
  currentCity?: string;
  destinationCity?: string;
}

export interface PickedFile {
  uri: string;
  name: string;
  type: string;
}
export interface MilitaryBranchOption {
  value: string;
  label: string;
}

export interface CompleteLandlordProfileDocumentsInput {
  businessLicense?: PickedFile;
  taxCertificate?: PickedFile;
  companyRegistration?: PickedFile;
  governmentId?: PickedFile;
  passport?: PickedFile;
  drivingLicense?: PickedFile;
}

export interface LandlordProfileResult {
  userId: string;
  businessLicenseUrl?: string;
  taxCertificateUrl?: string;
  companyRegistrationUrl?: string;
  governmentIdUrl?: string;
  passportUrl?: string;
  drivingLicenseUrl?: string;
}

export interface PartnerSelfSetupInput {
  installationName: string;
  address: string;
  gpsLocation?: string;
  branch: string;
  hoursFrom?: string;
  hoursTo?: string;
  emergencyNumber?: string;
  housingPhone?: string;
  housingBuilding?: string;
  transportPhone?: string;
  transportBuilding?: string;
  familyPhone?: string;
  familyBuilding?: string;
  website?: string;
  notes?: string;
}

export interface CompleteServiceProviderProfileInput {
  businessName: string;
  category: 'moving' | 'cleaning' | 'storage' | 'daycare' | 'school';
  description?: string;
  contactPhone?: string;
  contactEmail?: string;
  website?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
}

export interface PartnerSelfSetupResult {
  id: string;
  installationName: string;
  address: string;
  [key: string]: unknown;
}

// SDK 57 replaced the global `fetch` with Expo's WinterCG-compliant
// `expo/fetch`, whose multipart encoder only accepts a `string`, a
// `Blob`, or an object exposing `bytes()` for each FormData part. It does
// NOT understand the classic React Native `{ uri, name, type }` shape —
// passing that throws "Unsupported FormDataPart implementation" at
// serialization time, before the request ever reaches the network (the
// bug this file's outdated comment used to warn against is the opposite,
// older-SDK problem; on the SDK this app is on now, `{ uri, name, type }`
// is what's broken, not `File`).
//
// expo-file-system's `File` wraps a local file URI and exposes the
// Blob-like interface (`bytes()`, `type`, etc.) the new fetch expects, so
// wrapping the picker's uri in `new File(uri)` and appending that
// directly is the fix — no manual `{ uri, name, type }` object.
function toFormDataPart(picked: { uri: string; name: string; type: string }): File {
  return new File(picked.uri);
}

function buildRegisterForm(input: RegisterInput): FormData {
  const form = new FormData();
  form.append('name', input.name);
  form.append('email', input.email);
  form.append('password', input.password);
  if (input.phone) form.append('phone', input.phone);
  if (input.image) {
    form.append('image', toFormDataPart(input.image), input.image.name);
  }
  return form;
}

function buildLandlordDocumentsForm(input: CompleteLandlordProfileDocumentsInput): FormData {
  const form = new FormData();
  const fields: (keyof CompleteLandlordProfileDocumentsInput)[] = [
    'businessLicense',
    'taxCertificate',
    'companyRegistration',
    'governmentId',
    'passport',
    'drivingLicense',
  ];
  for (const field of fields) {
    const picked = input[field];
    if (!picked) continue;
    form.append(field, toFormDataPart(picked), picked.name);
  }
  return form;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: apiBaseQuery,
  endpoints: (builder) => ({
    register: builder.mutation<RegisterResult, RegisterInput>({
      queryFn: async (input, _api, _extraOptions, baseQuery) => {
        const body = buildRegisterForm(input);
        const result = await baseQuery({
          url: '/auth/register',
          method: 'POST',
          body,
        });
        if (result.error) return { error: result.error };
        return { data: result.data as RegisterResult };
      },
    }),

    verifyRegistrationOtp: builder.mutation<VerifyRegistrationOtpResult, { email: string; otp: string }>({
      query: (body) => ({ url: '/auth/verify-registration-otp', method: 'POST', body }),
      onQueryStarted: async (_arg, { queryFulfilled }) => {
        const { data } = await queryFulfilled;
        await setStoredTokens(data.accessToken, data.refreshToken);
      },
    }),

    resendRegistrationOtp: builder.mutation<MessageResult, { email: string }>({
      query: (body) => ({ url: '/auth/resend-registration-otp', method: 'POST', body }),
    }),

    login: builder.mutation<LoginResult, { email: string; password: string; rememberMe?: boolean }>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      onQueryStarted: async (_arg, { queryFulfilled }) => {
        const { data } = await queryFulfilled;
        await setStoredTokens(data.accessToken, data.refreshToken);
      },
    }),

    logout: builder.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
    }),

    forgotPassword: builder.mutation<MessageResult, { email: string }>({
      query: (body) => ({ url: '/auth/forgot-password', method: 'POST', body }),
    }),

    verifyForgotPasswordOtp: builder.mutation<MessageResult, { email: string; otp: string }>({
      query: (body) => ({ url: '/auth/verify-forgot-password-otp', method: 'POST', body }),
    }),

    changePassword: builder.mutation<MessageResult, { email: string; newPassword: string }>({
      query: (body) => ({ url: '/auth/change-password', method: 'POST', body }),
    }),

    selectRole: builder.mutation<User, { role: UserRole }>({
      query: (body) => ({ url: '/users/me/select-role', method: 'POST', body }),
    }),

    clearRole: builder.mutation<User, void>({
  query: () => ({ url: '/users/me/clear-role', method: 'POST' }),
}),
    completeMilitaryProfile: builder.mutation<MilitaryProfileResult, CompleteMilitaryProfileInput>({
      query: (body) => ({ url: '/users/me/military-profile', method: 'POST', body }),
    }),

    completeLandlordProfileDocuments: builder.mutation<LandlordProfileResult, CompleteLandlordProfileDocumentsInput>({
      queryFn: async (input, _api, _extraOptions, baseQuery) => {
        const body = buildLandlordDocumentsForm(input);

        const result = await baseQuery({
          url: '/users/me/landlord-profile/documents',
          method: 'POST',
          body,
        });
        if (result.error) return { error: result.error };
        return { data: result.data as LandlordProfileResult };
      },
    }),

    completeServiceProviderProfile: builder.mutation<any, CompleteServiceProviderProfileInput>({
      query: (body) => ({ url: '/service-provider/profile', method: 'POST', body }),
    }),

    partnerSelfSetup: builder.mutation<PartnerSelfSetupResult, PartnerSelfSetupInput>({
      query: (body) => ({ url: '/partner/installations/self-setup', method: 'POST', body }),
    }),
    getMe: builder.query<User, void>({
  query: () => ({ url: '/users/me', method: 'GET' }),
}),
getMilitaryBranches: builder.query<MilitaryBranchOption[], void>({
  query: () => ({ url: '/reference-data/military-branches', method: 'GET' }),
}),
  }),
});

export const {
  useRegisterMutation,
  useVerifyRegistrationOtpMutation,
  useResendRegistrationOtpMutation,
  useLoginMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useVerifyForgotPasswordOtpMutation,
  useChangePasswordMutation,
  useSelectRoleMutation,
  useCompleteMilitaryProfileMutation,
  useCompleteLandlordProfileDocumentsMutation,
  useCompleteServiceProviderProfileMutation,
  usePartnerSelfSetupMutation,
  useClearRoleMutation,
    useLazyGetMeQuery, 
      useGetMilitaryBranchesQuery,
} = authApi;