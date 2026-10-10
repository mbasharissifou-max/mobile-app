/**
 * The readable message from a failed API call. Errors from this app's base
 * query look like `{ message, code }`; raw server errors look like
 * `{ data: { message } }`. Handles both.
 */
export function apiErrorMessage(error: unknown, fallback: string): string {
  const e = error as { message?: string; data?: { message?: string } } | null | undefined;
  return e?.data?.message ?? e?.message ?? fallback;
}
