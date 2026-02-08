import axios, { AxiosError, AxiosInstance } from "axios";
import {
  getTokens,
  saveAccessToken,
  saveRefreshToken,
  clearTokens,
} from "../auth/storage";

const RAW_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "";
const BASE_URL = RAW_BASE_URL.endsWith("/api")
  ? RAW_BASE_URL
  : `${RAW_BASE_URL}/api`;

type RefreshResponse = {
  accessToken: string;
  refreshToken: string;
  expiresAt?: string;
};

let refreshing: Promise<string | null> | null = null;

const refreshAccessToken = async (): Promise<string | null> => {
  try {
    const { refreshToken } = await getTokens();
    if (!refreshToken) return null;

    const response = await axios.post<RefreshResponse>(
      `${BASE_URL}/auth/refresh`,
      {
        refreshToken,
      },
    );

    await saveAccessToken(response.data.accessToken);
    await saveRefreshToken(response.data.refreshToken);

    return response.data.accessToken;
  } catch {
    await clearTokens();
    return null;
  }
};

export const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: BASE_URL,
    timeout: 15000,
  });

  client.interceptors.request.use(async (config) => {
    const { accessToken } = await getTokens();
    const url = config.url ?? "";
    const isAuthRoute = url.startsWith("/auth");
    if (accessToken && !isAuthRoute) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${accessToken}`,
      };
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const status = error.response?.status;
      const original = error.config;

      if (status !== 401 || !original) {
        return Promise.reject(error);
      }

      if (!refreshing) {
        refreshing = refreshAccessToken().finally(() => {
          refreshing = null;
        });
      }

      const token = await refreshing;
      if (!token) return Promise.reject(error);

      original.headers = {
        ...original.headers,
        Authorization: `Bearer ${token}`,
      };

      return client.request(original);
    },
  );

  return client;
};

export const apiClient = createApiClient();
