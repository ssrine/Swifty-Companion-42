/**
 * Authenticated HTTP client for the 42 API v2.
 * Every request goes through getAccessToken() which handles caching & refresh.
 */

import { getAccessToken } from "./tokenService";
import { ERR } from "../utils/errors";

const BASE_URL = "https://api.intra.42.fr/v2";

export async function intraGet<T>(path: string): Promise<T> {
  const token = await getAccessToken();

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    // fetch() itself throws only on true network failure (offline, DNS, etc.)
    throw new Error(ERR.NETWORK);
  }

  if (response.status === 404) throw new Error(ERR.LOGIN_NOT_FOUND);
  if (!response.ok)           throw new Error(ERR.NETWORK);

  return response.json() as Promise<T>;
}
