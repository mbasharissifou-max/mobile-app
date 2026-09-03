// src/shared/utils/apiError.ts
//
// Single source of truth for turning an RTK Query error (NormalizedApiError,
// from src/store/baseQuery.ts) into a message worth showing the user.
//
// Why this exists: backend validation failures (ApiException.validation)
// come back with a generic top-level `message` ("Validation failed") and
// the actually useful text inside `fieldErrors[0].message` (e.g. "No active
// code found. Request a new one."). Reading only `error.message` — which
// every hook was doing via its own copy-pasted `extractErrorMessage` —
// shows the generic string and throws away the specific one. This checks
// fieldErrors first.

interface ApiFieldError {
  field: string;
  message: string;
}

interface NormalizedApiErrorShape {
  message?: unknown;
  fieldErrors?: ApiFieldError[];
}

export function extractErrorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === 'object') {
    const err = error as NormalizedApiErrorShape;

    // Prefer the specific field-level message (e.g. the real reason an
    // OTP was rejected) over the generic "Validation failed" wrapper.
    if (Array.isArray(err.fieldErrors) && err.fieldErrors.length > 0) {
      const first = err.fieldErrors[0]?.message;
      if (first) return first;
    }

    if ('message' in err && err.message) {
      return String(err.message);
    }
  }
  return fallback;
}