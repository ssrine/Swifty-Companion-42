import { getJson } from "./apiClient";
import type { UserProfile } from "../types/user";

export function fetchUserByLogin(login: string) {
  return getJson<UserProfile>(`/users/${encodeURIComponent(login)}/`);
}
