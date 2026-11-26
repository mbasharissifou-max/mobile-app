// Single source of truth for the backend address.
//
// - Local dev:   set EXPO_PUBLIC_API_URL in .env.local (your PC's LAN address).
// - Release/EAS/CI builds: EXPO_PUBLIC_API_URL comes from eas.json or the CI variable.
// - If it is missing or empty, a RELEASE build uses the production server and
//   never localhost (which on a phone would be the phone itself).
const PRODUCTION_API_URL = 'https://houseops-backend.onrender.com/api/v1';
const DEV_FALLBACK_API_URL = 'http://localhost:3000/api/v1';

export const API_URL = (
  process.env.EXPO_PUBLIC_API_URL?.trim() ||
  (__DEV__ ? DEV_FALLBACK_API_URL : PRODUCTION_API_URL)
).replace(/\/+$/, '');
