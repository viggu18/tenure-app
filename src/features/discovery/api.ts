import { apiClient } from "../../services/api/client";
import { DiscoveryQuery, DiscoveryResponse } from "./types";

const toQuery = (query: DiscoveryQuery) => {
  const params: Record<string, string> = {};

  if (query.page) params.page = String(query.page);
  if (query.pageSize) params.pageSize = String(query.pageSize);
  if (query.minPrice != null) params.minPrice = String(query.minPrice);
  if (query.maxPrice != null) params.maxPrice = String(query.maxPrice);
  if (query.verifiedOnly != null) params.verifiedOnly = String(query.verifiedOnly);
  if (query.lat != null) params.lat = String(query.lat);
  if (query.lng != null) params.lng = String(query.lng);
  if (query.radiusKm != null) params.radiusKm = String(query.radiusKm);
  if (query.minRating != null) params.minRating = String(query.minRating);
  if (query.availableNow != null) params.availableNow = String(query.availableNow);
  if (query.interestIds && query.interestIds.length > 0) {
    params.interestIds = query.interestIds.join(",");
  }

  return params;
};

export const fetchDiscovery = async (query: DiscoveryQuery): Promise<DiscoveryResponse> => {
  const response = await apiClient.get<DiscoveryResponse>("/discover", {
    params: toQuery(query),
  });

  return response.data;
};
