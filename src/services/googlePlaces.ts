// src/services/googlePlaces.ts
const PLACES_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_PLACES_API_KEY;

const AUTOCOMPLETE_URL = 'https://maps.googleapis.com/maps/api/place/autocomplete/json';
const DETAILS_URL = 'https://maps.googleapis.com/maps/api/place/details/json';
const GEOCODE_URL = 'https://maps.googleapis.com/maps/api/geocode/json';

export interface PlaceSuggestion {
  placeId: string;
  description: string;
  mainText: string;
  secondaryText: string;
}

export interface PlaceLocation {
  lat: number;
  lng: number;
  formattedAddress: string;
}

interface AutocompletePrediction {
  place_id: string;
  description: string;
  structured_formatting?: {
    main_text?: string;
    secondary_text?: string;
  };
}

interface AutocompleteResponse {
  status: string;
  predictions: AutocompletePrediction[];
}

interface DetailsResponse {
  status: string;
  result?: {
    formatted_address: string;
    geometry: { location: { lat: number; lng: number } };
  };
}

interface GeocodeResponse {
  status: string;
  results: Array<{ formatted_address: string }>;
}

function assertApiKey() {
  if (!PLACES_API_KEY) {
    throw new Error(
      'EXPO_PUBLIC_GOOGLE_PLACES_API_KEY is not set — add it to your .env to use place search.'
    );
  }
}

export async function fetchPlaceSuggestions(input: string): Promise<PlaceSuggestion[]> {
  const query = input.trim();
  if (!query) return [];
  assertApiKey();

  const url = `${AUTOCOMPLETE_URL}?input=${encodeURIComponent(query)}&types=(cities)&key=${PLACES_API_KEY}`;
  const response = await fetch(url);
  const data: AutocompleteResponse = await response.json();

  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Places autocomplete failed: ${data.status}`);
  }

  return (data.predictions ?? []).map((p) => ({
    placeId: p.place_id,
    description: p.description,
    mainText: p.structured_formatting?.main_text ?? p.description,
    secondaryText: p.structured_formatting?.secondary_text ?? '',
  }));
}

export async function fetchPlaceDetails(placeId: string): Promise<PlaceLocation> {
  assertApiKey();

  const url = `${DETAILS_URL}?place_id=${encodeURIComponent(placeId)}&fields=formatted_address,geometry&key=${PLACES_API_KEY}`;
  const response = await fetch(url);
  const data: DetailsResponse = await response.json();

  if (data.status !== 'OK' || !data.result) {
    throw new Error(`Place details failed: ${data.status}`);
  }

  return {
    lat: data.result.geometry.location.lat,
    lng: data.result.geometry.location.lng,
    formattedAddress: data.result.formatted_address,
  };
}

export async function reverseGeocode(lat: number, lng: number): Promise<string> {
  assertApiKey();

  const url = `${GEOCODE_URL}?latlng=${lat},${lng}&result_type=locality&key=${PLACES_API_KEY}`;
  const response = await fetch(url);
  const data: GeocodeResponse = await response.json();

  if (data.status !== 'OK' || !data.results.length) {
    throw new Error(`Reverse geocode failed: ${data.status}`);
  }

  return data.results[0].formatted_address;
}