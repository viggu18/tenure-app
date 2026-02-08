import { useCallback, useEffect, useMemo, useState } from "react";
import { getPayments, getPayouts, getWallet } from "./api";
import { Payment, Payout, Wallet } from "./types";

export type UseWalletState = {
  wallet: Wallet | null;
  payments: Payment[];
  payouts: Payout[];
  paymentsPage: number;
  payoutsPage: number;
  paymentsTotalPages: number;
  payoutsTotalPages: number;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  loadWallet: () => Promise<void>;
  refresh: () => Promise<void>;
  loadMorePayments: () => Promise<void>;
  loadMorePayouts: () => Promise<void>;
};

const PAGE_SIZE = 20;

export const useWallet = (): UseWalletState => {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [paymentsPage, setPaymentsPage] = useState(1);
  const [payoutsPage, setPayoutsPage] = useState(1);
  const [paymentsTotalPages, setPaymentsTotalPages] = useState(1);
  const [payoutsTotalPages, setPayoutsTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadWallet = useCallback(async () => {
    setError(null);
    const result = await getWallet();
    setWallet(result);
  }, []);

  const loadPayments = useCallback(async (page: number, replace = false) => {
    const response = await getPayments(page, PAGE_SIZE);
    setPaymentsPage(response.page);
    setPaymentsTotalPages(response.totalPages);
    setPayments((prev) => (replace ? response.items : [...prev, ...response.items]));
  }, []);

  const loadPayouts = useCallback(async (page: number, replace = false) => {
    const response = await getPayouts(page, PAGE_SIZE);
    setPayoutsPage(response.page);
    setPayoutsTotalPages(response.totalPages);
    setPayouts((prev) => (replace ? response.items : [...prev, ...response.items]));
  }, []);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        loadWallet(),
        loadPayments(1, true),
        loadPayouts(1, true),
      ]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to refresh wallet";
      setError(message);
    } finally {
      setIsRefreshing(false);
    }
  }, [loadWallet, loadPayments, loadPayouts]);

  const loadMorePayments = useCallback(async () => {
    if (paymentsPage >= paymentsTotalPages) return;
    await loadPayments(paymentsPage + 1);
  }, [paymentsPage, paymentsTotalPages, loadPayments]);

  const loadMorePayouts = useCallback(async () => {
    if (payoutsPage >= payoutsTotalPages) return;
    await loadPayouts(payoutsPage + 1);
  }, [payoutsPage, payoutsTotalPages, loadPayouts]);

  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      try {
        await Promise.all([
          loadWallet(),
          loadPayments(1, true),
          loadPayouts(1, true),
        ]);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to load wallet";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    void init();
  }, [loadWallet, loadPayments, loadPayouts]);

  return useMemo(() => ({
    wallet,
    payments,
    payouts,
    paymentsPage,
    payoutsPage,
    paymentsTotalPages,
    payoutsTotalPages,
    isLoading,
    isRefreshing,
    error,
    loadWallet,
    refresh,
    loadMorePayments,
    loadMorePayouts,
  }), [wallet, payments, payouts, paymentsPage, payoutsPage, paymentsTotalPages, payoutsTotalPages, isLoading, isRefreshing, error, loadWallet, refresh, loadMorePayments, loadMorePayouts]);
};
