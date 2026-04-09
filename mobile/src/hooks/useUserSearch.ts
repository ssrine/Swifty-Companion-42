import { useState } from "react";
import { fetchUserByLogin } from "../services/userService";
import { ERR } from "../utils/errors";
import type { UserProfile } from "../types/user";

export function useUserSearch() {
  const [loading, setLoading] = useState(false);
  const [error,   setError  ] = useState<string | null>(null);

  const searchUser = async (login: string): Promise<UserProfile | null> => {
    // Trim here so callers never have to think about it
    const trimmed = login.trim();

    if (!trimmed) {
      setError(ERR.EMPTY_LOGIN);
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      return await fetchUserByLogin(trimmed);
    } catch (e) {
      setError(e instanceof Error ? e.message : ERR.UNEXPECTED);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => setError(null);

  return { loading, error, searchUser, reset };
}
