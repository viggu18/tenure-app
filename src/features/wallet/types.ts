export type Wallet = {
  id: string;
  balance: number;
  lockedBalance: number;
  currency: string;
};

export type Payment = {
  id: string;
  bookingId: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
};

export type Payout = {
  id: string;
  bookingId: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
};
