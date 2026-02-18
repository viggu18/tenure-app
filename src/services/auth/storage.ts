import * as SecureStore from "expo-secure-store";

const ACCESS_KEY = "auth.accessToken";
const REFRESH_KEY = "auth.refreshToken";
const ONBOARDING_KEY = "onboarding.completed";

export type AuthTokens = {
  accessToken: string | null;
  refreshToken: string | null;
};

export const saveAccessToken = async (token: string) => {
  await SecureStore.setItemAsync(ACCESS_KEY, token);
};

export const saveRefreshToken = async (token: string) => {
  await SecureStore.setItemAsync(REFRESH_KEY, token);
};

export const getTokens = async (): Promise<AuthTokens> => {
  const [accessToken, refreshToken] = await Promise.all([
    SecureStore.getItemAsync(ACCESS_KEY),
    SecureStore.getItemAsync(REFRESH_KEY),
  ]);

  return { accessToken, refreshToken };
};

export const clearTokens = async () => {
  await Promise.all([
    SecureStore.deleteItemAsync(ACCESS_KEY),
    SecureStore.deleteItemAsync(REFRESH_KEY),
  ]);
};

export const setOnboardingCompleted = async (completed: boolean) => {
  await SecureStore.setItemAsync(ONBOARDING_KEY, completed ? "true" : "false");
};

export const getOnboardingCompleted = async (): Promise<boolean | null> => {
  const value = await SecureStore.getItemAsync(ONBOARDING_KEY);
  if (value == null) return null;
  return value === "true";
};
