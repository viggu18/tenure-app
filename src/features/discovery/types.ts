export type DiscoveryQuery = {
  page?: number;
  pageSize?: number;
  minPrice?: number;
  maxPrice?: number;
  verifiedOnly?: boolean;
  lat?: number;
  lng?: number;
  radiusKm?: number;
  minRating?: number;
  availableNow?: boolean;
  interestIds?: string[];
};

export type DiscoveryResult = {
  id: string;
  userId: string;
  fullName: string;
  avatarUrl: string | null;
  headline: string | null;
  hourlyRate: number;
  currency: string;
  ratingAvg: number;
  ratingCount: number;
  verified: boolean;
  distanceKm: number | null;
  interestMatchCount: number;
  isAvailableNow: boolean;
  matchScore: number;
};

export type DiscoveryResponse = {
  data: DiscoveryResult[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};
