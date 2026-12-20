import { AxiosInstance } from "axios";

import { useAuth } from "./AuthContext";
import { fetchCsrfCookie } from "./apiClient";
import useApiClient from "./useApiClient";
import type { AuthResult, UserType } from "../types/auth";

export function useFetchCsrfToken() {
  const fetchCsrfToken = async (path: string) => fetchCsrfCookie(path);

  return fetchCsrfToken;
}

async function BasicAuthAPIRequest(
  path: string,
  requestBody: object,
  apiClient: AxiosInstance,
  setUser: (user: UserType) => void
): Promise<AuthResult> {
  try {
    const response = await apiClient.post(path, requestBody);
    setUser(response.data);
    return { success: true };
  } catch (error) {
    return { success: false, error: error };
  }
}

export function useLogin() {
  const apiClient = useApiClient();
  const { setUser, config } = useAuth();
  const login = async (requestBody: object) => {
    return await BasicAuthAPIRequest(
      config?.loginUrl || "",
      requestBody,
      apiClient,
      setUser
    );
  };

  return { login };
}

export function useRegister() {
  const apiClient = useApiClient();
  const { setUser, config } = useAuth();

  const register = async (requestBody: object) => {
    return await BasicAuthAPIRequest(
      config?.registerUrl || "",
      requestBody,
      apiClient,
      setUser
    );
  };

  return { register };
}

export function useLogout() {
  const apiClient = useApiClient();
  const { setUser, config } = useAuth();

  const logout = async (): Promise<AuthResult> => {
    try {
      await apiClient.post(config?.logoutUrl || "");
      return { success: true };
    } catch (error) {
      return { success: false, error: error };
    } finally {
      setUser(null);
    }
  };

  return { logout };
}
