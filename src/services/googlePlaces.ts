// src/services/geoapifyPlaces.ts
const GEOAPIFY_API_KEY = process.env.EXPO_PUBLIC_GEOAPIFY_API_KEY;

const AUTOCOMPLETE_URL = 'https://api.geoapify.com/v1/geocode/autocomplete';
const REVERSE_URL = 'https://api.geoapify.com/v1/geocode/reverse';

export interface PlaceSuggestion {
  placeId: string;
  description: string;
  mainText: string;
  secondaryText: string;
  lat: number;
  lng: number;
}

export interface PlaceLocation {
  lat: number;
  lng: number;
  formattedAddress: string;
}

interface GeoapifyFeature {
  properties: {
    place_id: string;
    formatted: string;
    city?: string;
    state?: string;
    country?: string;
    lat: number;
    lon: number;
  };
}

interface GeoapifyResponse {
  features: GeoapifyFeature[];
}

function assertApiKey() {
  if (!GEOAPIFY_API_KEY) {
    throw new Error(
      'EXPO_PUBLIC_GEOAPIFY_API_KEY is not set — add it to your .env to use place search.'
    );
  }
}

export async function fetchPlaceSuggestions(input: string): Promise<PlaceSuggestion[]> {
  const query = input.trim();
  if (!query) return [];
  assertApiKey();

  // type=city matches your Google (cities) filter constraint
  const url = `${AUTOCOMPLETE_URL}?text=${encodeURIComponent(query)}&type=city&apiKey=${GEOAPIFY_API_KEY}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Geoapify autocomplete failed: ${response.statusText}`);
  }

  const data: GeoapifyResponse = await response.json();

  return (data.features ?? []).map((f) => {
    const mainText = f.properties.city ?? f.properties.formatted.split(',')[0];
    const secondaryText = [f.properties.state, f.properties.country].filter(Boolean).join(', ');

    return {
      placeId: f.properties.place_id,
      description: f.properties.formatted,
      mainText: mainText,
      secondaryText: secondaryText || f.properties.formatted,
      lat: f.properties.lat,
      lng: f.properties.lon,
    };
  });
}

/**
 * Geoapify returns full geometry directly inside the autocomplete response,
 * so most callers should just use the lat/lng already on the picked
 * PlaceSuggestion instead of firing a second request. This is kept only
 * as a fallback for callers that only have a placeId in hand.
 */
export async function fetchPlaceDetails(placeId: string): Promise<PlaceLocation> {
  assertApiKey();

  const url = `https://api.geoapify.com/v1/place-details?id=${encodeURIComponent(placeId)}&apiKey=${GEOAPIFY_API_KEY}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Geoapify details failed: ${response.statusText}`);
  }

  const data: GeoapifyResponse = await response.json();
  const feature = data.features?.[0];

  if (!feature) {
    throw new Error('Place details not found');
  }

  return {
    lat: feature.properties.lat,
    lng: feature.properties.lon,
    formattedAddress: feature.properties.formatted,
  };
}

export async function reverseGeocode(lat: number, lng: number): Promise<string> {
  assertApiKey();

  // type=city restricts it to city/locality level matching your original code
  const url = `${REVERSE_URL}?lat=${lat}&lon=${lng}&type=city&apiKey=${GEOAPIFY_API_KEY}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Geoapify reverse geocode failed: ${response.statusText}`);
  }

  const data: GeoapifyResponse = await response.json();
  const feature = data.features?.[0];

  if (!feature) {
    throw new Error('Reverse geocode failed: No results');
  }

  return feature.properties.formatted;
}

/** ZIP / postal code at a point, or null when Geoapify has none. */
export async function reverseGeocodeZip(lat: number, lng: number): Promise<string | null> {
  assertApiKey();
  const url = `${REVERSE_URL}?lat=${lat}&lon=${lng}&apiKey=${GEOAPIFY_API_KEY}`;
  const response = await fetch(url);
  if (!response.ok) return null;
  const data = (await response.json()) as { features?: { properties: { postcode?: string } }[] };
  const zip = data.features?.[0]?.properties?.postcode?.match(/^\d{5}/)?.[0];
  return zip ?? null;
}
