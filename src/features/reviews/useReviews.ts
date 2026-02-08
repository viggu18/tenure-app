import { useCallback, useEffect, useMemo, useState } from "react";
import { getUserReviews } from "./api";
import { Review } from "./types";

export type UseReviewsState = {
  reviews: Review[];
  total: number;
  page: number;
  totalPages: number;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  loadReviews: (userId: string) => Promise<void>;
  refresh: () => Promise<void>;
  loadMore: () => Promise<void>;
};

const PAGE_SIZE = 20;

export const useReviews = (userId: string): UseReviewsState => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadReviews = useCallback(async (targetId: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getUserReviews(targetId, 1, PAGE_SIZE);
      setReviews(result.items);
      setTotal(result.total);
      setPage(result.page);
      setTotalPages(result.totalPages);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load reviews";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const result = await getUserReviews(userId, 1, PAGE_SIZE);
      setReviews(result.items);
      setTotal(result.total);
      setPage(result.page);
      setTotalPages(result.totalPages);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to refresh reviews";
      setError(message);
    } finally {
      setIsRefreshing(false);
    }
  }, [userId]);

  const loadMore = useCallback(async () => {
    if (page >= totalPages) return;
    const nextPage = page + 1;
    const result = await getUserReviews(userId, nextPage, PAGE_SIZE);
    setReviews((prev) => [...prev, ...result.items]);
    setPage(result.page);
    setTotalPages(result.totalPages);
  }, [page, totalPages, userId]);

  useEffect(() => {
    void loadReviews(userId);
  }, [loadReviews, userId]);

  return useMemo(() => ({
    reviews,
    total,
    page,
    totalPages,
    isLoading,
    isRefreshing,
    error,
    loadReviews,
    refresh,
    loadMore,
  }), [reviews, total, page, totalPages, isLoading, isRefreshing, error, loadReviews, refresh, loadMore]);
};
