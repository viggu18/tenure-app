import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DiscoveryQuery, DiscoveryResult } from "./types";
import { fetchDiscovery } from "./api";

export type UseDiscoveryState = {
  items: DiscoveryResult[];
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  error: string | null;
  page: number;
  totalPages: number;
  refresh: () => Promise<void>;
  loadMore: () => Promise<void>;
  setQuery: (next: DiscoveryQuery) => void;
};

const DEFAULT_PAGE_SIZE = 20;

export const useDiscovery = (initialQuery: DiscoveryQuery = {}): UseDiscoveryState => {
  const [query, setQuery] = useState<DiscoveryQuery>({
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    ...initialQuery,
  });
  const [items, setItems] = useState<DiscoveryResult[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(false);

  const load = useCallback(async (nextPage: number, replace: boolean) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setError(null);

    try {
      const response = await fetchDiscovery({
        ...query,
        page: nextPage,
        pageSize: query.pageSize ?? DEFAULT_PAGE_SIZE,
      });

      setPage(response.page);
      setTotalPages(response.totalPages);
      setItems((prev) => (replace ? response.data : [...prev, ...response.data]));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load discovery";
      setError(message);
    } finally {
      inFlight.current = false;
      setIsLoading(false);
      setIsRefreshing(false);
      setIsLoadingMore(false);
    }
  }, [query]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await load(1, true);
  }, [load]);

  const loadMore = useCallback(async () => {
    if (isLoadingMore || isRefreshing) return;
    if (page >= totalPages) return;
    setIsLoadingMore(true);
    await load(page + 1, false);
  }, [isLoadingMore, isRefreshing, page, totalPages, load]);

  useEffect(() => {
    setIsLoading(true);
    void load(1, true);
  }, [load]);

  const updateQuery = useCallback((next: DiscoveryQuery) => {
    setQuery((prev) => ({
      ...prev,
      ...next,
      page: 1,
    }));
  }, []);

  return useMemo(() => ({
    items,
    isLoading,
    isRefreshing,
    isLoadingMore,
    error,
    page,
    totalPages,
    refresh,
    loadMore,
    setQuery: updateQuery,
  }), [items, isLoading, isRefreshing, isLoadingMore, error, page, totalPages, refresh, loadMore, updateQuery]);
};
