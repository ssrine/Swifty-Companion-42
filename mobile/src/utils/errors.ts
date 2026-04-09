/**
 * Central place for all user-facing error messages.
 * Import from here instead of writing strings directly in services/hooks.
 */
export const ERR = {
  EMPTY_LOGIN:      "Please enter a login.",
  LOGIN_NOT_FOUND:  "Login not found.",
  NETWORK:          "Network request failed.",
  AUTH_FAILED:      "Failed to authenticate with the 42 API.",
  NO_CREDENTIALS:   "42 API credentials are not configured.",
  UNEXPECTED:       "An unexpected error occurred.",
} as const;
