// src/constants/routes.ts
export const ROUTES = {
  SPLASH: '/' as const,
  AUTH: {
    LOGIN: '/(auth)/login' as const,
    SIGN_UP: '/(auth)/sign-up' as const,
    FORGOT_PASSWORD: '/(auth)/forgot-password' as const,
    VERIFY_OTP: '/(auth)/verify-otp' as const,
    CREATE_PASSWORD: '/(auth)/create-password' as const,
    SUCCESS: '/(auth)/success' as const,
    LOCATION_INFO: '/(auth)/location-info' as const,    // ← MOVED here
    ROLE_SELECTION: '/(auth)/role-selection' as const,   // ← MOVED here
  },
  ONBOARDING: {
    WELCOME: '/(onboarding)/welcome' as const,
    // LOCATION_INFO removed — it's auth now
    // ROLE_SELECTION removed — it's auth now
  },
  MILITARY: {
    HOME: '/(military)' as const,
    SEARCH: '/(military)/search' as const,
    MESSAGES: '/(military)/messages' as const,
    PROFILE: '/(military)/profile' as const,
    PROPERTIES: '/(military)/properties' as const,
    PROPERTY_DETAILS: (id: string) => `/(military)/properties/${id}` as const,
    NOTIFICATIONS: '/(military)/notifications' as const,
    AI: '/(military)/ai' as const,
    JOBS: '/(military)/jobs' as const,
    JOB_DETAILS: (id: string) => `/(military)/jobs/${id}` as const,
    UTILITIES: '/(military)/utilities' as const,
    RESOURCES: '/(military)/resources' as const,
    SETTINGS: '/(military)/settings' as const,
  },
} as const;