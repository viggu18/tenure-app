import { useCallback, useEffect, useMemo, useState } from "react";
import { CompanionProfile, Persona, Profile } from "./types";
import { getCompanionProfile, getMyProfile, getPersonas, setInterests, updateCompanionProfile, updateProfile } from "./api";

let cachedProfile: Profile | null = null;
let cachedCompanionProfile: CompanionProfile | null = null;
let cachedPersonas: Persona[] | null = null;

export type UseProfileState = {
  profile: Profile | null;
  companionProfile: CompanionProfile | null;
  personas: Persona[];
  isLoading: boolean;
  error: string | null;
  loadProfile: () => Promise<void>;
  loadCompanionProfile: () => Promise<void>;
  saveProfile: (input: Partial<Profile>) => Promise<void>;
  saveInterests: (personaIds: string[]) => Promise<void>;
  loadPersonas: () => Promise<void>;
  saveCompanionProfile: (input: Partial<CompanionProfile>) => Promise<void>;
};

export const useProfile = (): UseProfileState => {
  const [profile, setProfile] = useState<Profile | null>(cachedProfile);
  const [companionProfile, setCompanionProfile] = useState<CompanionProfile | null>(cachedCompanionProfile);
  const [personas, setPersonas] = useState<Persona[]>(cachedPersonas ?? []);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProfile = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getMyProfile();
      cachedProfile = result;
      setProfile(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load profile";
      setError(message);
      setProfile(null);
      cachedProfile = null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadPersonas = useCallback(async () => {
    setError(null);
    try {
      if (cachedPersonas) {
        setPersonas(cachedPersonas);
        return;
      }
      const list = await getPersonas();
      cachedPersonas = list;
      setPersonas(list);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load interests";
      setError(message);
    }
  }, []);

  const loadCompanionProfile = useCallback(async () => {
    try {
      const result = await getCompanionProfile();
      cachedCompanionProfile = result;
      setCompanionProfile(result);
    } catch {
      cachedCompanionProfile = null;
      setCompanionProfile(null);
    }
  }, []);

  const saveProfile = useCallback(async (input: Partial<Profile>) => {
    setError(null);
    const updated = await updateProfile({
      fullName: input.fullName,
      avatarUrl: input.avatarUrl ?? undefined,
      bio: input.bio ?? undefined,
      gender: input.gender ?? undefined,
      dob: input.dob ?? undefined,
      locale: input.locale ?? undefined,
    });
    cachedProfile = updated;
    setProfile(updated);
  }, []);

  const saveInterests = useCallback(async (personaIds: string[]) => {
    setError(null);
    await setInterests(personaIds);
  }, []);

  const saveCompanionProfile = useCallback(async (input: Partial<CompanionProfile>) => {
    setError(null);
    const updated = await updateCompanionProfile({
      headline: input.headline ?? undefined,
      hourlyRate: input.hourlyRate ?? undefined,
      currency: input.currency ?? undefined,
    });
    cachedCompanionProfile = updated;
    setCompanionProfile(updated);
  }, []);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  return useMemo(() => ({
    profile,
    companionProfile,
    personas,
    isLoading,
    error,
    loadProfile,
    loadCompanionProfile,
    saveProfile,
    saveInterests,
    loadPersonas,
    saveCompanionProfile,
  }), [profile, companionProfile, personas, isLoading, error, loadProfile, loadCompanionProfile, saveProfile, saveInterests, loadPersonas, saveCompanionProfile]);
};
