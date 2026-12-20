import type { AxiosInstance } from "axios";
import type { ReactNode } from "react";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  [key: string]: any;
};

export type UserType = {
  user: AuthUser;
  [key: string]: any;
};

export type AuthContextConfigType = {
  baseUrl: string;
  csrfCookieUrl: string;
  loginUrl: string;
  logoutUrl: string;
  registerUrl: string;
};

export type AuthContextType = {
  user: UserType | null;
  setUser: (user: UserType | null) => void;
  csrfToken: string | null;
  setCsrfToken: (token: string | null) => void;
  config: AuthContextConfigType | null;
  apiClient: AxiosInstance;
};

export type AuthContextProps = {
  config: AuthContextConfigType;
  children: ReactNode;
};

export type AuthResult = { success: true } | { success: false; error: unknown };
