import * as axios from 'axios';
import { AxiosInstance } from 'axios';
import React, { ReactNode } from 'react';

type AuthUser = {
    id: number;
    name: string;
    email: string;
    [key: string]: any;
};
type UserType = {
    user: AuthUser;
    [key: string]: any;
};
type AuthContextConfigType = {
    baseUrl: string;
    csrfCookieUrl: string;
    loginUrl: string;
    logoutUrl: string;
    registerUrl: string;
};
type AuthContextType = {
    user: UserType | null;
    setUser: (user: UserType | null) => void;
    csrfToken: string | null;
    setCsrfToken: (token: string | null) => void;
    config: AuthContextConfigType | null;
    apiClient: AxiosInstance;
};
type AuthContextProps = {
    config: AuthContextConfigType;
    children: ReactNode;
};
type AuthResult = {
    success: true;
} | {
    success: false;
    error: unknown;
};

declare function useFetchCsrfToken(): (path: string) => Promise<string>;
declare function useLogin(): {
    login: (requestBody: object) => Promise<AuthResult>;
};
declare function useRegister(): {
    register: (requestBody: object) => Promise<AuthResult>;
};
declare function useLogout(): {
    logout: () => Promise<AuthResult>;
};

declare function useApiClient(): axios.AxiosInstance;

declare function AuthProvider({ config, children }: AuthContextProps): React.JSX.Element;
declare function useAuth(): AuthContextType;

declare const readXsrfCookie: () => string | null;
declare const createApiClient: (baseURL?: string) => axios.AxiosInstance;

export { type AuthContextConfigType, type AuthContextProps, type AuthContextType, AuthProvider, type AuthResult, type AuthUser, type UserType, createApiClient, readXsrfCookie, useApiClient, useAuth, useFetchCsrfToken, useLogin, useLogout, useRegister };
