import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiClient } from "../../services/api/client";
import {
  clearTokens,
  getTokens,
  saveAccessToken,
  saveRefreshToken,
  setOnboardingCompleted,
} from "../../services/auth/storage";

export type AuthUser = {
  id: string;
  role: "EXPLORER" | "COMPANION" | "ADMIN";
};

export type AuthState = {
  isLoading: boolean;
  isAuthenticated: boolean;
  user: AuthUser | null;
};

type LoginInput = { email: string; password: string };

type RegisterInput = { email: string; password: string; role?: AuthUser["role"] };

type AuthContextValue = AuthState & {
  login: (input: LoginInput) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => Promise<void>;
};

type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  user?: AuthUser;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const decodeBase64Url = (value: string): string | null => {
  try {
    const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
    if (typeof globalThis.atob !== "function") return null;
    return globalThis.atob(padded);
  } catch {
    return null;
  }
};

const decodeUser = (token: string): AuthUser | null => {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const decodedPayload = decodeBase64Url(payload);
    if (!decodedPayload) return null;
    const decoded = JSON.parse(decodedPayload) as { id?: string; role?: AuthUser["role"] };
    if (!decoded?.id || !decoded?.role) return null;
    return { id: decoded.id, role: decoded.role };
  } catch {
    return null;
  }
};

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    isLoading: true,
    isAuthenticated: false,
    user: null,
  });

  useEffect(() => {
    const boot = async () => {
      const { accessToken } = await getTokens();
      if (!accessToken) {
        setState({ isLoading: false, isAuthenticated: false, user: null });
        return;
      }

      const user = decodeUser(accessToken);
      setState({ isLoading: false, isAuthenticated: true, user });
    };

    void boot();
  }, []);

  const login = async (input: LoginInput) => {
    const response = await apiClient.post<AuthResponse>("/auth/login", input);
    await saveAccessToken(response.data.accessToken);
    await saveRefreshToken(response.data.refreshToken);
    const user = response.data.user ?? decodeUser(response.data.accessToken);
    setState({ isLoading: false, isAuthenticated: true, user });
  };

  const register = async (input: RegisterInput) => {
    const response = await apiClient.post<AuthResponse>("/auth/register", input);
    await saveAccessToken(response.data.accessToken);
    await saveRefreshToken(response.data.refreshToken);
    await setOnboardingCompleted(false);
    const user = response.data.user ?? decodeUser(response.data.accessToken);
    setState({ isLoading: false, isAuthenticated: true, user });
  };

  const logout = async () => {
    try {
      const { refreshToken } = await getTokens();
      if (refreshToken) {
        await apiClient.post("/auth/logout", { refreshToken });
      }
    } finally {
      await clearTokens();
      setState({ isLoading: false, isAuthenticated: false, user: null });
    }
  };

  const value = useMemo<AuthContextValue>(() => ({
    ...state,
    login,
    register,
    logout,
  }), [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
