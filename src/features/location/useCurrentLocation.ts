// src/features/location/useCurrentLocation.ts
// The phone's current position (foreground permission only). Coordinates are
// rounded to ~100 m so they make a stable cache key for API queries.
import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

export type LocationStatus = 'loading' | 'granted' | 'denied' | 'unavailable';
export interface Coords {
  lat: number;
  lng: number;
}

const FIVE_MIN = 5 * 60 * 1000;
let cached: (Coords & { at: number }) | null = null;
const round = (n: number) => Math.round(n * 1000) / 1000;

/** `enabled=false` skips the permission prompt and lookup entirely. */
export function useCurrentLocation(enabled = true): { coords: Coords | null; status: LocationStatus } {
  const fresh = cached && Date.now() - cached.at < FIVE_MIN ? cached : null;
  const [coords, setCoords] = useState<Coords | null>(fresh ? { lat: fresh.lat, lng: fresh.lng } : null);
  const [status, setStatus] = useState<LocationStatus>(fresh ? 'granted' : 'loading');

  useEffect(() => {
    if (!enabled || coords) return;
    let cancelled = false;
    (async () => {
      try {
        const perm = await Location.requestForegroundPermissionsAsync();
        if (perm.status !== 'granted') {
          if (!cancelled) setStatus('denied');
          return;
        }
        const pos =
          (await Location.getLastKnownPositionAsync()) ??
          (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }));
        if (cancelled) return;
        const c = { lat: round(pos.coords.latitude), lng: round(pos.coords.longitude) };
        cached = { ...c, at: Date.now() };
        setCoords(c);
        setStatus('granted');
      } catch {
        if (!cancelled) setStatus('unavailable');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [coords, enabled]);

  return { coords, status };
}
