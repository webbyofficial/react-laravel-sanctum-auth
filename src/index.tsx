import {
  useRegister,
  useLogin,
  useLogout,
  useFetchCsrfToken,
} from "./auth/AuthAPI";
import useApiClient from "./auth/useApiClient";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import { createApiClient, readXsrfCookie } from "./auth/apiClient";

export type {
  AuthContextConfigType,
  AuthContextProps,
  AuthContextType,
  AuthResult,
  AuthUser,
  UserType,
} from "./types/auth";

export {
  AuthProvider,
  useAuth,
  useRegister,
  useLogin,
  useLogout,
  useFetchCsrfToken,
  useApiClient,
  createApiClient,
  readXsrfCookie,
};
