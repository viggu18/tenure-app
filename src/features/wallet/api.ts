import { apiClient } from "../../services/api/client";
import { Wallet, Payment, Payout } from "./types";

export type Paginated<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export const getWallet = async (): Promise<Wallet> => {
  const response = await apiClient.get<Wallet>("/wallet/me");
  return response.data;
};

export const getPayments = async (page = 1, pageSize = 20): Promise<Paginated<Payment>> => {
  const response = await apiClient.get<Paginated<Payment>>("/payments/me", {
    params: { page, pageSize },
  });
  return response.data;
};

export const getPayouts = async (page = 1, pageSize = 20): Promise<Paginated<Payout>> => {
  const response = await apiClient.get<Paginated<Payout>>("/payouts/me", {
    params: { page, pageSize },
  });
  return response.data;
};
