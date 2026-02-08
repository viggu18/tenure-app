import { apiClient } from "../../services/api/client";
import { CompanionProfile, Persona, Profile } from "./types";

export type UpdateProfileInput = Partial<{
  fullName: string;
  avatarUrl: string;
  bio: string;
  gender: string;
  dob: string;
  locale: string;
}>;

export type UpdateCompanionProfileInput = Partial<{
  headline: string;
  hourlyRate: number;
  currency: string;
}>;

export const getMyProfile = async (): Promise<Profile> => {
  const response = await apiClient.get<Profile>("/profiles/me");
  return response.data;
};

export const updateProfile = async (input: UpdateProfileInput): Promise<Profile> => {
  const response = await apiClient.put<Profile>("/profiles/me", input);
  return response.data;
};

export const setInterests = async (personaIds: string[]): Promise<void> => {
  await apiClient.post("/profiles/interests", { personaIds });
};

export const getPersonas = async (): Promise<Persona[]> => {
  const response = await apiClient.get<Persona[]>("/personas");
  return response.data;
};

export const getCompanionProfile = async (): Promise<CompanionProfile> => {
  const response = await apiClient.get<CompanionProfile>("/companions/me");
  return response.data;
};

export const updateCompanionProfile = async (input: UpdateCompanionProfileInput): Promise<CompanionProfile> => {
  const response = await apiClient.put<CompanionProfile>("/companions/me", input);
  return response.data;
};
