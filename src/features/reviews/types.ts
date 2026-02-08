export type Review = {
  id: string;
  bookingId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number;
  comment?: string | null;
  createdAt: string;
};

export type ReviewPage = {
  items: Review[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};
