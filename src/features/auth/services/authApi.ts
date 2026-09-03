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
import { File } from 'expo-file-system';
import { apiBaseQuery } from '../../../store/baseQuery';
import { setStoredTokens } from '../../../services/tokenStorage';
import { User } from '../../../types';
import { UserRole } from '../../../constants/enums';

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
}

export interface MilitaryProfileResult {
  userId: string;
  currentLatitude: number;
  currentLongitude: number;
  destinationLatitude: number;
  destinationLongitude: number;
  movingDate: string;
}

export interface PickedFile {
  uri: string;
  name: string;
  type: string;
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
  baseType: string;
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

export interface PartnerSelfSetupResult {
  id: string;
  installationName: string;
  address: string;
  [key: string]: unknown;
}

async function buildRegisterForm(input: RegisterInput): Promise<FormData> {
  const form = new FormData();
  form.append('name', input.name);
  form.append('email', input.email);
  form.append('password', input.password);
  if (input.phone) form.append('phone', input.phone);
  if (input.image) {
    const file = new File(input.image.uri);
    form.append('image', file, input.image.name);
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
    const file = new File(picked.uri);
    form.append(field, file, picked.name);
  }
  return form;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: apiBaseQuery,
  endpoints: (builder) => ({
    register: builder.mutation<RegisterResult, RegisterInput>({
      queryFn: async (input, _api, _extraOptions, baseQuery) => {
        const body = await buildRegisterForm(input);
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

    partnerSelfSetup: builder.mutation<PartnerSelfSetupResult, PartnerSelfSetupInput>({
      query: (body) => ({ url: '/partner/installations/self-setup', method: 'POST', body }),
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
  usePartnerSelfSetupMutation,
} = authApi;