// src/features/auth/services/authService.ts
import { AuthServiceResponse } from '../types/auth.types';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Mock credential map — swap role by email
const MOCK_USERS: Record<string, { id: string; name: string; role: 'military_family' | 'landlord' | 'base_partner' }> = {
  'military@test.com':  { id: 'usr_001', name: 'Sgt. Bashar',   role: 'military_family' },
  'landlord@test.com':  { id: 'usr_002', name: 'John Landlord',  role: 'landlord' },
  'partner@test.com':   { id: 'usr_003', name: 'Base Partner',   role: 'base_partner' },
};

export const authService = {
  login: async (email: string, password: string): Promise<AuthServiceResponse> => {
    await delay(1200);
    const mockUser = MOCK_USERS[email.toLowerCase().trim()];
    if (!mockUser) throw new Error('No account found for this email.');
    return {
      success: true,
      token: 'mock-jwt-token-12345',
      user: { ...mockUser, email },
    };
  },
  signUp: async (data: { fullName: string; email: string; password: string; phone: string }): Promise<AuthServiceResponse> => {
    await delay(1500);
    if (data.email === 'exists@houseops.com') throw new Error('An account with this email already exists.');
    return { success: true };
  },
  requestPasswordReset: async (email: string): Promise<AuthServiceResponse> => {
    await delay(1200);
    return { success: true, message: `OTP sent to ${email}` };
  },
  verifyOtp: async (otp: string): Promise<AuthServiceResponse> => {
    await delay(1000);
    if (otp !== '123456') throw new Error('Invalid verification code.');
    return { success: true };
  },
  resetPassword: async (newPassword: string): Promise<AuthServiceResponse> => {
    await delay(1200);
    return { success: true };
  },
};