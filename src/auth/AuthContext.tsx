import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { createApiClient, fetchCsrfCookie, readXsrfCookie } from "./apiClient";
import type { AuthContextProps, AuthContextType, UserType } from "../types/auth";

const USER_KEY = "user";
const LEGACY_CSRF_KEY = "csrfToken";

const AuthContent = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  csrfToken: null,
  setCsrfToken: () => {},
  config: null,
  apiClient: createApiClient(),
});

const readStoredUser = (): UserType | null => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as UserType | null) : null;
  } catch {
    return null;
  }
};

const storeUser = (value: UserType | null) => {
  try {
    if (value === null) localStorage.removeItem(USER_KEY);
    else localStorage.setItem(USER_KEY, JSON.stringify(value));
  } catch {
    return;
  }
};

const clearLegacyCsrf = () => {
  try {
    localStorage.removeItem(LEGACY_CSRF_KEY);
  } catch {
    return;
  }
};

export function AuthProvider({ config, children }: AuthContextProps) {
  const [user, setUserState] = useState<UserType | null>(readStoredUser);
  const [csrfToken, setCsrfToken] = useState<string | null>(readXsrfCookie);
  const apiClient = useMemo(() => createApiClient(config.baseUrl), [config.baseUrl]);

  const setUser = useCallback((value: UserType | null) => {
    storeUser(value);
    setUserState(value);
  }, []);

  useEffect(() => {
    let active = true;
    clearLegacyCsrf();
    fetchCsrfCookie(new URL(config.csrfCookieUrl, config.baseUrl).href)
      .then((token) => {
        if (active) setCsrfToken(token);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
    // eslint-disable-next-line
  }, [config.baseUrl, config.csrfCookieUrl]);

  const value = useMemo(
    () => ({ user, setUser, csrfToken, setCsrfToken, config, apiClient }),
    [user, setUser, csrfToken, config, apiClient]
  );

  return <AuthContent.Provider value={value}>{children}</AuthContent.Provider>;
}

export function useAuth() {
  return useContext(AuthContent);
}
