import { useState } from "react";

import { fetchUserByLogin } from "../services/userService";
import type { UserProfile } from "../types/user";

export function useUserSearch() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchUser = async (login: string): Promise<UserProfile | null> => {
    const trimmedLogin = login.trim();

    if (!trimmedLogin) {
      setError("Please enter a login.");
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      return await fetchUserByLogin(trimmedLogin);
    } catch (caughtError) {
      if (caughtError instanceof Error) {
        setError(caughtError.message);
      } else {
        setError("An unexpected error happened.");
      }

      return null;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setError(null);
  };

  return {
    error,
    loading,
    reset,
    searchUser,
  };
}
