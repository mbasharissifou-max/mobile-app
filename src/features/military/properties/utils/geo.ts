// src/features/military/properties/utils/geo.ts
// Small geo helpers: parse the "lat, lng" text partners save for their gate and
// work out a straight-line distance. Driving distance/time comes from the server.

const toNum = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : null;
};

/** Accepts "35.1335, -79.006" or "35.1335° N, 79.0060° W". */
export function parseGps(text?: string | null): { lat: number; lng: number } | null {
  if (!text) return null;
  const parts = [...text.matchAll(/(-?\d+(?:\.\d+)?)\s*°?\s*([NSEWnsew])?/g)];
  if (parts.length < 2) return null;
  const val = (m: RegExpMatchArray) => {
    const n = Number(m[1]);
    const h = m[2]?.toUpperCase();
    return h === 'S' || h === 'W' ? -Math.abs(n) : n;
  };
  const lat = val(parts[0]);
  const lng = val(parts[1]);
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { lat, lng };
}

export function haversineMiles(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 3958.8;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Straight-line miles from a listing to its base gate, rounded to 0.1; 0 when unknown. */
export function straightLineMilesToBase(api: {
  lat?: number | string | null;
  lng?: number | string | null;
  nearestInstallation?: { gpsCoordinates?: string | null } | null;
}): number {
  const lat = toNum(api.lat);
  const lng = toNum(api.lng);
  const gate = parseGps(api.nearestInstallation?.gpsCoordinates);
  if (lat === null || lng === null || !gate) return 0;
  return Math.round(haversineMiles({ lat, lng }, gate) * 10) / 10;
}
