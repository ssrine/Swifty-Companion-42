/**
 * ─────────────────────────────────────────────────────────────
 * OAuth2 — Client Credentials token manager
 * ─────────────────────────────────────────────────────────────
 *
 * WHY CLIENT CREDENTIALS?
 *   The 42 API supports "client_credentials" grant for server-to-server
 *   calls. This is appropriate here because we are fetching public student
 *   data (no user-specific write actions). The user never needs to log in.
 *
 * WHY EXPO_PUBLIC_* IS ACCEPTABLE HERE?
 *   In a real production app, secrets would live on a backend server that
 *   the mobile app never sees. For this 42 school project the subject
 *   explicitly asks for a mobile-only app, so storing credentials in .env
 *   (git-ignored) is the accepted approach. EXPO_PUBLIC_* variables are
 *   bundled at build time — they are NOT visible at runtime to other apps,
 *   and the .env file is never committed to git.
 *
 * HOW TOKEN CACHING WORKS ("do not create a token per query"):
 *   1. First request → fetch a fresh token from /oauth/token, cache it.
 *   2. Subsequent requests → return cached token (no new HTTP call).
 *   3. Token is refreshed automatically 60 s before it expires.
 *   4. The cache lives in module scope — it survives the whole app session.
 * ─────────────────────────────────────────────────────────────
 */

import { ERR } from "../utils/errors";

const TOKEN_URL         = "https://api.intra.42.fr/oauth/token";
const REFRESH_BUFFER_MS = 60_000; // refresh 60 s before actual expiry

// Expo inlines EXPO_PUBLIC_* values at build time via babel-preset-expo.
const CLIENT_ID     = process.env.EXPO_PUBLIC_FORTY_TWO_CLIENT_ID     ?? "";
const CLIENT_SECRET = process.env.EXPO_PUBLIC_FORTY_TWO_CLIENT_SECRET ?? "";

type CachedToken = {
  accessToken: string;
  expiresAt: number; // Unix timestamp in ms
};

// Module-level cache — shared across all calls for the lifetime of the app.
let cache: CachedToken | null = null;

async function requestNewToken(): Promise<CachedToken> {
  const clientId     = CLIENT_ID;
  const clientSecret = CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error(ERR.NO_CREDENTIALS);
  }

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type:    "client_credentials",
      client_id:     clientId,
      client_secret: clientSecret,
    }),
  });

  if (!response.ok) {
    throw new Error(ERR.AUTH_FAILED);
  }

  const data = await response.json();

  // 42 API returns created_at (Unix seconds) + expires_in (seconds)
  return {
    accessToken: data.access_token,
    expiresAt:   (data.created_at + data.expires_in) * 1000,
  };
}

/**
 * Returns a valid Bearer token.
 * Uses the cache when possible; auto-refreshes when close to expiry.
 */
export async function getAccessToken(): Promise<string> {
  const now = Date.now();

  if (cache && cache.expiresAt - now > REFRESH_BUFFER_MS) {
    return cache.accessToken; // reuse — no new request
  }

  cache = await requestNewToken(); // fetch (or refresh)
  return cache.accessToken;
}
