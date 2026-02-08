export type Profile = {
  id: string;
  userId: string;
  fullName: string;
  avatarUrl?: string | null;
  bio?: string | null;
  dob?: string | null;
  gender?: string | null;
  locale?: string | null;
};

export type CompanionProfile = {
  id: string;
  userId: string;
  headline?: string | null;
  hourlyRate: number;
  currency: string;
  verified: boolean;
  ratingAvg: number;
  ratingCount: number;
};

export type Persona = {
  id: string;
  name: string;
  category?: string | null;
};
