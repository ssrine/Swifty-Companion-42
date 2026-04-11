import { ERR } from "../utils/errors";

const TOKEN_URL         = "https://api.intra.42.fr/oauth/token";
const REFRESH_BUFFER_MS = 60_000; 

const CLIENT_ID     = process.env.EXPO_PUBLIC_FORTY_TWO_CLIENT_ID     ?? "";
const CLIENT_SECRET = process.env.EXPO_PUBLIC_FORTY_TWO_CLIENT_SECRET ?? "";

type CachedToken = {
  accessToken: string;
  expiresAt: number;
};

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

  return {
    accessToken: data.access_token,
    expiresAt:   (data.created_at + data.expires_in) * 1000,
  };
}

export async function getAccessToken(): Promise<string> {
  const now = Date.now();

  if (cache && cache.expiresAt - now > REFRESH_BUFFER_MS) {
    return cache.accessToken;
  }

  cache = await requestNewToken();
  return cache.accessToken;
}
