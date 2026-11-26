// Single source of truth for the backend address.
//
// DEV (Metro / dev client): EXPO_PUBLIC_DEV_API_URL from .env.local, i.e. your PC's
//   LAN address. Falls back to EXPO_PUBLIC_API_URL, then localhost.
// RELEASE (APK/AAB, EAS, CI): EXPO_PUBLIC_API_URL (eas.json / CI variable), else the
//   production server. The dev-only variable is ignored, so a release build can never
//   point at your PC.
const PRODUCTION_API_URL = 'https://houseops-backend.onrender.com/api/v1';
const DEV_FALLBACK_API_URL = 'http://localhost:3000/api/v1';

const configured = process.env.EXPO_PUBLIC_API_URL?.trim();
const devConfigured = process.env.EXPO_PUBLIC_DEV_API_URL?.trim();

export const API_URL = (
  __DEV__
    ? devConfigured || configured || DEV_FALLBACK_API_URL
    : configured || PRODUCTION_API_URL
).replace(/\/+$/, '');
