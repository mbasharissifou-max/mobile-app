// src/features/auth/types/auth.types.ts
export interface LoginFormValues { email: string; password: string; rememberMe?: boolean; }
export interface SignUpFormValues { fullName: string; email: string; phone: string; password: string; confirmPassword: string; acceptedTerms: boolean; optInUpdates?: boolean; }
export interface ForgotPasswordFormValues { email: string; }
export interface ResetPasswordFormValues { otp: string; newPassword: string; confirmPassword: string; }
export interface AuthServiceResponse {
  success: boolean;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
    role: 'military_family' | 'landlord' | 'service_provider'; // was 'military'
  };
  message?: string;
}